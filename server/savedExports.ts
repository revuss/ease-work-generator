import { existsSync, readFileSync } from 'node:fs';
import { copyFile, mkdir, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { ExportJob } from '../src/types/export';
import { type VideoFormat, videoPresets } from '../src/video/config';
import { parseVideoInput } from './renderInput';

export type SavedExport = { data: ExportJob; output: string };

export function loadSavedExports(root: string): SavedExport[] {
  const saved: SavedExport[] = [];
  for (const format of Object.keys(videoPresets) as VideoFormat[]) {
    let selected: SavedExport | null = null;
    // Checked-in videos work on a fresh clone; newer local exports take precedence.
    for (const location of ['assets', 'out'] as const) {
      try {
        const folder = path.join(
          root,
          location,
          location === 'assets' ? 'videos' : 'exports',
        );
        const value: Partial<ExportJob> = JSON.parse(
          readFileSync(path.join(folder, `${format}.json`), 'utf8'),
        );
        if (
          typeof value.id !== 'string' ||
          !/^[0-9a-f-]{36}$/.test(value.id) ||
          value.format !== format ||
          value.status !== 'complete'
        )
          continue;
        const input = parseVideoInput(value);
        const output = path.join(
          folder,
          location === 'assets' ? `junibot-${format}.mp4` : `${value.id}.mp4`,
        );
        if (!existsSync(output)) continue;
        const data: ExportJob = {
          ...input,
          id: value.id,
          status: 'complete',
          progress: 100,
          message: 'Your video is ready to download.',
          createdAt: typeof value.createdAt === 'string' ? value.createdAt : '',
          fileName: `junibot-${format}.mp4`,
        };
        if (!selected || data.createdAt >= selected.data.createdAt)
          selected = { data, output };
      } catch {
        /* An absent or invalid local record must not hide the checked-in video. */
      }
    }
    if (selected) saved.push(selected);
  }
  return saved;
}

async function writeMetadata(folder: string, data: ExportJob) {
  const metadata = path.join(folder, `${data.format}.json`);
  await writeFile(`${metadata}.tmp`, JSON.stringify(data, null, 2) + '\n');
  await rename(`${metadata}.tmp`, metadata);
}

export async function saveCompletedExport(
  root: string,
  data: ExportJob,
  output: string,
) {
  if (data.status !== 'complete')
    throw new Error('Only completed videos can become reusable assets.');
  const runtimeFolder = path.join(root, 'out', 'exports');
  const assetFolder = path.join(root, 'assets', 'videos');
  await Promise.all([
    mkdir(runtimeFolder, { recursive: true }),
    mkdir(assetFolder, { recursive: true }),
  ]);
  const asset = path.join(assetFolder, `junibot-${data.format}.mp4`);
  await copyFile(output, `${asset}.tmp`);
  await rename(`${asset}.tmp`, asset);
  await writeMetadata(assetFolder, data);
  await writeMetadata(runtimeFolder, data);
}
