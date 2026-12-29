import { useEffect, useState } from 'react';
import { Button } from '../components/library/ui/Button';
import { ConfirmDialog } from '../components/library/ui/ConfirmDialog';
import { ImageCard } from '../components/library/ui/ImageCard';
import { Input } from '../components/library/ui/Input';
import { WorkspaceHeader } from '../components/WorkspaceHeader';
import { formatFileSize } from '../lib/formatFileSize';
import type { StaticImage } from '../types/images';

async function requestImages(url: string, options?: RequestInit) {
  const response = await fetch(url, options);
  if (!response.headers.get('content-type')?.includes('application/json'))
    throw new Error(
      'The local image service is not ready. Refresh the page and try again.',
    );
  const body = await response.json();
  if (!response.ok) throw new Error(body.error ?? 'The image request failed.');
  return body;
}

export default function ImagesPage() {
  const [images, setImages] = useState<StaticImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [search, setSearch] = useState('');
  const [pending, setPending] = useState<StaticImage | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    requestImages('/api/images', { signal: controller.signal })
      .then((body) => {
        if (!controller.signal.aborted) setImages(body.images);
      })
      .catch((failure: Error) => {
        if (!controller.signal.aborted) setError(failure.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  async function refresh() {
    setLoading(true);
    setError('');
    setNotice('');
    try {
      const body = await requestImages('/api/images');
      setImages(body.images);
    } catch (failure) {
      setError(
        failure instanceof Error
          ? failure.message
          : 'The gallery could not be refreshed.',
      );
    } finally {
      setLoading(false);
    }
  }

  async function deleteImage() {
    if (!pending || deleting) return;
    const selected = pending;
    setDeleting(true);
    setDeleteError('');
    try {
      await requestImages(
        `/api/images/file?path=${encodeURIComponent(selected.path)}`,
        { method: 'DELETE', headers: { 'Content-Type': 'application/json' } },
      );
      setImages((current) =>
        current.filter((image) => image.path !== selected.path),
      );
      setPending(null);
      setNotice(`Deleted ${selected.name} from assets/static.`);
    } catch (failure) {
      setDeleteError(
        failure instanceof Error
          ? failure.message
          : 'The image could not be deleted.',
      );
    } finally {
      setDeleting(false);
    }
  }

  const visible = images.filter((image) =>
    image.path.toLowerCase().includes(search.toLowerCase().trim()),
  );
  return (
    <div className="app-shell">
      <WorkspaceHeader active="images" />
      <main className="images-page">
        <div className="workspace-heading">
          <div>
            <p className="eyebrow">YOUR STATIC ASSET LIBRARY</p>
            <h1>Images</h1>
            <p>
              Images from <code>assets/static</code>. Deleting here also removes
              the file from that folder.
            </p>
          </div>
          <Button
            variant="secondary"
            onClick={() => void refresh()}
            disabled={loading || deleting}
          >
            {loading ? 'Loading…' : 'Refresh folder ↻'}
          </Button>
        </div>
        <div className="images-toolbar">
          <Input
            label="Search images"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by file name or folder"
          />
          <p>
            {visible.length} of {images.length} images ·{' '}
            {formatFileSize(images.reduce((sum, image) => sum + image.size, 0))}
          </p>
        </div>
        {notice ? (
          <p className="gallery-notice" role="status">
            {notice}
          </p>
        ) : null}
        {error ? (
          <div className="gallery-error" role="alert">
            <p>{error}</p>
            <Button
              variant="secondary"
              onClick={() => void refresh()}
              disabled={loading}
            >
              Try again
            </Button>
          </div>
        ) : null}
        {loading ? (
          <p className="gallery-loading" role="status">
            Reading assets/static…
          </p>
        ) : visible.length > 0 ? (
          <div className="images-grid">
            {visible.map((image) => (
              <ImageCard
                key={`${image.path}-${image.modifiedAt}`}
                image={image}
                disabled={deleting}
                onDelete={(selected) => {
                  setPending(selected);
                  setDeleteError('');
                }}
              />
            ))}
          </div>
        ) : !error ? (
          <div className="gallery-empty">
            <h2>
              {search ? 'No matching images' : 'No images in this folder yet'}
            </h2>
            <p>
              {search
                ? 'Try another file name or clear the search.'
                : 'Add image files to assets/static, then click Refresh folder.'}
            </p>
          </div>
        ) : null}
        <p className="images-folder-note">
          The folder is the source of truth. New files appear after refresh, and
          deleted files stay removed when you reopen this page.
        </p>
      </main>
      <footer>
        <span>JUNIBOT · STATIC IMAGE LIBRARY</span>
        <span>Stored locally in assets/static</span>
      </footer>
      <ConfirmDialog
        open={Boolean(pending)}
        title="Delete this image?"
        description={
          pending
            ? `Permanently delete assets/static/${pending.path} from this computer? This cannot be undone.`
            : ''
        }
        confirmLabel="Delete permanently"
        busy={deleting}
        error={deleteError}
        onCancel={() => {
          if (!deleting) setPending(null);
        }}
        onConfirm={() => void deleteImage()}
      />
    </div>
  );
}
