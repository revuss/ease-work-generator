import { lstat, mkdir, readdir, realpath, unlink } from 'node:fs/promises';
import path from 'node:path';
import type { StaticImage } from '../src/types/images';

const imageTypes: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.jfif': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.bmp': 'image/bmp',
  '.ico': 'image/x-icon',
  '.tif': 'image/tiff',
  '.tiff': 'image/tiff',
  '.heic': 'image/heic',
  '.heif': 'image/heif',
};

export class ImageStoreError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}

function isWithin(root: string, target: string) {
  const relative = path.relative(root, target);
  return (
    !path.isAbsolute(relative) &&
    relative !== '..' &&
    !relative.startsWith(`..${path.sep}`)
  );
}

function validateImagePath(relative: string | null) {
  if (
    !relative ||
    relative.length > 1024 ||
    /[\\:\0]/.test(relative) ||
    path.isAbsolute(relative) ||
    relative
      .split('/')
      .some((part) => !part || part === '.' || part === '..') ||
    !imageTypes[path.extname(relative).toLowerCase()]
  ) {
    throw new ImageStoreError('Choose an image inside assets/static.', 400);
  }
  return relative;
}

export class StaticImageStore {
  constructor(private projectRoot: string) {}

  private async root() {
    const folder = path.join(this.projectRoot, 'assets', 'static');
    await mkdir(folder, { recursive: true });
    const info = await lstat(folder);
    const [actual, project] = await Promise.all([
      realpath(folder),
      realpath(this.projectRoot),
    ]);
    if (info.isSymbolicLink() || !isWithin(project, actual))
      throw new ImageStoreError(
        'The image folder must be inside this project and cannot be a symbolic link.',
        403,
      );
    return actual;
  }

  async file(value: string | null) {
    const relative = validateImagePath(value);
    const root = await this.root();
    const candidate = path.resolve(root, relative);
    if (!isWithin(root, candidate))
      throw new ImageStoreError('This file is outside the image folder.', 403);
    try {
      const info = await lstat(candidate);
      const actual = await realpath(candidate);
      if (!info.isFile() || info.isSymbolicLink() || !isWithin(root, actual))
        throw new ImageStoreError(
          'Only regular images inside assets/static can be opened or deleted.',
          403,
        );
      return {
        absolute: actual,
        info,
        contentType: imageTypes[path.extname(relative).toLowerCase()],
      };
    } catch (error) {
      if (
        error &&
        typeof error === 'object' &&
        'code' in error &&
        error.code === 'ENOENT'
      )
        throw new ImageStoreError(
          'This image no longer exists. Refresh the gallery.',
          404,
        );
      throw error;
    }
  }

  async list(): Promise<StaticImage[]> {
    const root = await this.root();
    const images: StaticImage[] = [];
    const visit = async (directory: string) => {
      for (const entry of await readdir(directory, { withFileTypes: true })) {
        if (entry.isSymbolicLink()) continue;
        const absolute = path.join(directory, entry.name);
        if (entry.isDirectory()) {
          await visit(absolute);
          continue;
        }
        if (
          !entry.isFile() ||
          !imageTypes[path.extname(entry.name).toLowerCase()]
        )
          continue;
        const relative = path
          .relative(root, absolute)
          .split(path.sep)
          .join('/');
        try {
          const { info } = await this.file(relative);
          images.push({
            path: relative,
            name: entry.name,
            size: info.size,
            modifiedAt: info.mtime.toISOString(),
            url: `/api/images/file?path=${encodeURIComponent(relative)}&v=${info.mtimeMs}`,
          });
        } catch (error) {
          if (error instanceof ImageStoreError && error.status === 404)
            continue;
          throw error;
        }
      }
    };
    await visit(root);
    return images.sort((a, b) => a.path.localeCompare(b.path));
  }

  async delete(relative: string | null) {
    const { absolute } = await this.file(relative);
    await unlink(absolute);
  }
}
