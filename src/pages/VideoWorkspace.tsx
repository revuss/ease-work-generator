import type { PlayerRef } from '@remotion/player';
import { lazy, Suspense, useRef, useState } from 'react';
import { ExportPanel } from '../components/ExportPanel';
import { Button } from '../components/library/ui/Button';
import { Input } from '../components/library/ui/Input';
import { PreviewBoundary } from '../components/PreviewBoundary';
import { WorkspaceHeader } from '../components/WorkspaceHeader';
import { chapters } from '../data/junibot';
import { useVideoExport } from '../hooks/useVideoExport';
import {
  defaultVideoProps,
  type VideoFormat,
  videoPresets,
} from '../video/config';

const VideoPreview = lazy(() => import('../components/VideoPreview'));

export function VideoWorkspace({ format }: { format: VideoFormat }) {
  const [title, setTitle] = useState(defaultVideoProps.title);
  const [accent, setAccent] = useState(defaultVideoProps.accent);
  const [activeScene, setActiveScene] = useState('curiosity');
  const player = useRef<PlayerRef>(null);
  const exporter = useVideoExport(format);
  const preset = videoPresets[format];

  function jumpTo(index: number) {
    player.current?.pause();
    player.current?.seekTo(chapters[index].from * preset.fps + 15);
    setActiveScene(chapters[index].id);
  }

  return (
    <div className="app-shell video-workspace">
      <WorkspaceHeader active={format} />
      <main>
        <div className="workspace-heading">
          <div>
            <p className="eyebrow">SMALL PARTS. BIG DISCOVERIES.</p>
            <h1>
              {preset.label}
              <span className="format-tag">{preset.ratio}</span>
            </h1>
            <p>
              The 40-second Junibot story. Six scenes, reusable 3D models, and
              subtitles. No voiceover.
            </p>
          </div>
          <div className="workspace-meta">
            <strong>
              {preset.width} × {preset.height}
            </strong>
            <span>40 seconds · 30 fps</span>
          </div>
        </div>
        <div
          className={`reel-workspace ${format === 'instagram' ? 'reel-workspace--portrait' : ''}`}
        >
          <section
            className="preview-panel"
            aria-label={`${preset.label} preview`}
          >
            <div className="preview-toolbar">
              <span className="template-label">JUNIBOT · BRAND REEL</span>
              <span className="preview-ratio">{preset.ratio} · SUBTITLED</span>
            </div>
            <div className={`reel-stage reel-stage--${format}`}>
              <PreviewBoundary>
                <Suspense
                  fallback={
                    <div className="preview-message" role="status">
                      Loading the Junibot scenes…
                    </div>
                  }
                >
                  <VideoPreview
                    title={title}
                    accent={accent}
                    format={format}
                    busy={exporter.busy}
                    playerRef={player}
                    onChapterChange={setActiveScene}
                  />
                </Suspense>
              </PreviewBoundary>
            </div>
            <div className="preview-caption">
              <span className="status-dot" />
              Press play or choose a scene to preview.
            </div>
          </section>
          <aside className="reel-sidebar">
            <section aria-labelledby="scenes-heading">
              <div className="sidebar-heading">
                <h2 id="scenes-heading">The story</h2>
                <span>6 scenes · 40s</span>
              </div>
              <ol className="scene-list">
                {chapters.map((chapter, index) => (
                  <li key={chapter.id}>
                    <button
                      type="button"
                      className={
                        activeScene === chapter.id
                          ? 'scene-button is-active'
                          : 'scene-button'
                      }
                      onClick={() => jumpTo(index)}
                      disabled={exporter.busy}
                      aria-label={`Preview ${chapter.label}, ${chapter.from} to ${chapter.to} seconds`}
                    >
                      <span className="scene-number">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span>
                        <strong>{chapter.label}</strong>
                        <small>
                          {chapter.from}–{chapter.to} seconds
                        </small>
                      </span>
                      <span aria-hidden="true">↗</span>
                    </button>
                  </li>
                ))}
              </ol>
            </section>
            <section
              className="reel-customise"
              aria-labelledby="customise-heading"
            >
              <h2 id="customise-heading">Finishing touches</h2>
              <Input
                label="Closing brand name"
                value={title}
                maxLength={24}
                disabled={exporter.busy}
                onChange={(event) => setTitle(event.target.value)}
                hint="Appears in the final scene."
              />
              <Input
                label="Brand accent"
                type="color"
                value={accent}
                disabled={exporter.busy}
                onChange={(event) => setAccent(event.target.value)}
                hint="Coral, from the Junibuild website."
              />
              <Button
                variant="secondary"
                disabled={exporter.busy}
                onClick={() => {
                  setTitle(defaultVideoProps.title);
                  setAccent(defaultVideoProps.accent);
                }}
              >
                Restore brand colours ↻
              </Button>
            </section>
          </aside>
        </div>
        <ExportPanel
          {...exporter}
          format={format}
          onCreate={() => void exporter.create({ title, accent, format })}
          valid={title.trim().length > 0}
        />
        <div className="reference-note">
          <span>
            Based on{' '}
            <a
              href="https://www.junibuild.com/"
              target="_blank"
              rel="noreferrer"
            >
              Junibuild’s colours and public feature information ↗
            </a>
            . The workshop, hint and device scenes are labelled illustrations,
            not signed-in product recordings.
          </span>
          <a href="/junibot/caption.txt" download="junibot-caption.txt">
            Download post caption ↓
          </a>
          <a href="/junibot/subtitles.srt" download="junibot-subtitles.srt">
            Download subtitles ↓
          </a>
        </div>
      </main>
      <footer>
        <span>JUNIBOT · SMALL PARTS. BIG DISCOVERIES.</span>
        <span>Created on your laptop · No audio</span>
      </footer>
    </div>
  );
}
