import { useState } from 'react';
import { formatFileSize } from '../../../lib/formatFileSize';
import type { StaticImage } from '../../../types/images';
import { Button } from './Button';

export function ImageCard({
  image,
  disabled,
  onDelete,
}: {
  image: StaticImage;
  disabled?: boolean;
  onDelete: (image: StaticImage) => void;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <article className="image-card">
      <a
        className="image-card-preview"
        href={image.url}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${image.name}`}
      >
        {failed ? (
          <span className="image-preview-fallback">
            Preview unavailable
            <br />
            Open original ↗
          </span>
        ) : (
          <img
            src={image.url}
            alt={image.name}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
          />
        )}
      </a>
      <div className="image-card-details">
        <h2 title={image.name}>{image.name}</h2>
        <p className="image-card-path" title={image.path}>
          {image.path}
        </p>
        <p className="image-card-meta">
          {formatFileSize(image.size)} ·{' '}
          {new Date(image.modifiedAt).toLocaleDateString()}
        </p>
        <div className="image-card-actions">
          <a href={image.url} target="_blank" rel="noreferrer">
            Open original ↗
          </a>
          <Button
            variant="danger"
            disabled={disabled}
            onClick={() => onDelete(image)}
            aria-label={`Delete ${image.name}`}
          >
            Delete image
          </Button>
        </div>
      </div>
    </article>
  );
}
