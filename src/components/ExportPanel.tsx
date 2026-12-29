import type { useVideoExport } from '../hooks/useVideoExport';
import { type VideoFormat, videoPresets } from '../video/config';
import { Button } from './library/ui/Button';

type ExportPanelProps = ReturnType<typeof useVideoExport> & {
  onCreate: () => void;
  valid: boolean;
  format: VideoFormat;
};

export function ExportPanel({
  job,
  busy,
  pending,
  checking,
  error,
  cancel,
  onCreate,
  valid,
  format,
}: ExportPanelProps) {
  const ready = job?.status === 'complete';
  const preset = videoPresets[format];
  return (
    <section className="export-panel" aria-labelledby="export-heading">
      <div className="export-intro">
        <p className="eyebrow">CREATE YOUR FINISHED VIDEO</p>
        <h2 id="export-heading">
          Ready for {format === 'instagram' ? 'the feed' : 'the big screen'}.
        </h2>
        <p>
          Export this {preset.ratio} version with all six scenes and subtitles
          baked into the MP4.
        </p>
        <div className="format-pills">
          <span>MP4 · H.264</span>
          <span>
            {preset.width} × {preset.height}
          </span>
          <span>40 seconds</span>
          <span>Subtitles only · Silent</span>
        </div>
      </div>
      <div className="export-actions">
        <div aria-live="polite" aria-atomic="true" className="export-status">
          {checking ? <p>Connecting to your local renderer…</p> : null}
          {job ? (
            <>
              <strong>{job.message}</strong>
              {ready ? (
                <p>
                  {videoPresets[job.format].label} · “{job.title}” · Ready to
                  save.
                </p>
              ) : null}
            </>
          ) : (
            <p>
              Your laptop creates the video locally. This 40-second 3D video can
              take several minutes.
            </p>
          )}
          {busy ? (
            <>
              <progress
                max={100}
                value={job?.progress ?? 0}
                aria-label="Video export progress"
              />
              <span className="progress-label">
                {job?.progress ?? 0}% · You can cancel below. One export runs at
                a time.
              </span>
            </>
          ) : null}
        </div>
        {error ? (
          <p className="export-error" role="alert">
            {error}
          </p>
        ) : null}
        <div className="export-buttons">
          {ready ? (
            <a
              className="button button--primary download-button"
              href={`/api/exports/${job.id}/file`}
              download={job.fileName}
            >
              Download {videoPresets[job.format].ratio} MP4 ↓
            </a>
          ) : null}
          <Button
            variant={ready ? 'secondary' : 'primary'}
            onClick={onCreate}
            disabled={busy || checking || !valid}
          >
            {pending
              ? 'Starting…'
              : busy
                ? 'Creating video…'
                : `Create ${preset.ratio} video`}{' '}
            <span aria-hidden="true">↗</span>
          </Button>
          {busy && !pending ? (
            <Button
              variant="secondary"
              onClick={() => void cancel()}
              disabled={job?.message === 'Stopping the export…'}
            >
              Cancel export
            </Button>
          ) : null}
        </div>
        {!valid ? (
          <p className="field-error">
            Enter a closing brand name before exporting.
          </p>
        ) : null}
      </div>
    </section>
  );
}
