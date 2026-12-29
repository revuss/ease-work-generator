import { randomUUID } from 'node:crypto';

import { mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import type { ExportJob } from '../src/types/export';
import { isExportBusy } from '../src/types/export';
import {
  type VideoFormat,
  type VideoProps,
  videoPresets,
} from '../src/video/config';
import { loadSavedExports, saveCompletedExport } from './savedExports';

type InternalJob = {
  data: ExportJob;
  output: string;
  cancel?: () => void;
  cancellationRequested: boolean;
};

export class RenderJobs {
  private jobs = new Map<string, InternalJob>();
  private currentId: string | null = null;

  constructor(private root: string) {
    for (const saved of loadSavedExports(root)) {
      this.jobs.set(saved.data.id, { ...saved, cancellationRequested: false });
      if (
        !this.currentId ||
        saved.data.createdAt >
          (this.jobs.get(this.currentId)?.data.createdAt ?? '')
      )
        this.currentId = saved.data.id;
    }
  }
  current(format?: VideoFormat) {
    const active = this.currentId
      ? (this.jobs.get(this.currentId)?.data ?? null)
      : null;
    if (!format || isExportBusy(active)) return active;
    return (
      [...this.jobs.values()]
        .reverse()
        .find((job) => job.data.format === format)?.data ?? null
    );
  }
  get(id: string) {
    return this.jobs.get(id);
  }

  create(inputProps: VideoProps) {
    if (isExportBusy(this.current())) return null;
    const id = randomUUID();
    const job: InternalJob = {
      data: {
        id,
        status: 'preparing',
        progress: 0,
        message: 'Preparing your scene…',
        ...inputProps,
        createdAt: new Date().toISOString(),
        fileName: `junibot-${inputProps.format}.mp4`,
      },
      output: path.join(this.root, 'out', 'exports', `${id}.mp4`),
      cancellationRequested: false,
    };
    this.jobs.set(id, job);
    this.currentId = id;
    void this.render(job, inputProps);
    return job.data;
  }

  cancel(id: string) {
    const job = this.jobs.get(id);
    if (!job || !isExportBusy(job.data)) return;
    job.cancellationRequested = true;
    job.data.message = 'Stopping the export…';
    job.cancel?.();
  }

  private async render(job: InternalJob, inputProps: VideoProps) {
    try {
      const [{ bundle }, { makeCancelSignal, selectComposition, renderMedia }] =
        await Promise.all([
          import('@remotion/bundler'),
          import('@remotion/renderer'),
        ]);
      const { cancel, cancelSignal } = makeCancelSignal();
      job.cancel = cancel;
      await mkdir(path.dirname(job.output), { recursive: true });
      // Re-bundle each export so source edits are included; Remotion reuses its build cache.
      const serveUrl = await bundle({
        entryPoint: path.join(this.root, 'src', 'video', 'index.ts'),
        outDir: path.join(this.root, 'out', 'render-bundle'),
        rootDir: this.root,
        onProgress: (progress) => {
          job.data.progress = Math.round(progress * 0.15);
          if (!job.cancellationRequested)
            job.data.message = 'Preparing your scene…';
        },
      });
      if (job.cancellationRequested) throw new Error('Cancelled');
      job.data.message = 'Opening the local video renderer…';
      const chromiumOptions = { gl: 'angle' as const };
      const composition = await selectComposition({
        serveUrl,
        id: videoPresets[inputProps.format].id,
        inputProps,
        chromiumOptions,
        cancelSignal,
      });
      if (job.cancellationRequested) throw new Error('Cancelled');
      job.data.status = 'rendering';
      job.data.message = 'Creating your MP4…';
      await renderMedia({
        serveUrl,
        composition,
        inputProps,
        chromiumOptions,
        cancelSignal,
        codec: 'h264',
        pixelFormat: 'yuv420p',
        outputLocation: job.output,
        concurrency: 1,
        logLevel: 'error',
        onProgress: ({ progress, renderedFrames }) => {
          job.data.progress = Math.max(
            job.data.progress,
            15 + Math.floor(progress * 84),
          );
          if (!job.cancellationRequested)
            job.data.message = `Creating your video · ${Math.min(renderedFrames, composition.durationInFrames)} of ${composition.durationInFrames} frames`;
        },
      });
      if (job.cancellationRequested) throw new Error('Cancelled');
      job.data.status = 'complete';
      job.data.progress = 100;
      job.data.message = 'Your video is ready to download.';
      await saveCompletedExport(this.root, job.data, job.output).catch(
        (error) => console.warn('[saved video asset]', error),
      );
    } catch (error) {
      job.data.status = job.cancellationRequested ? 'cancelled' : 'failed';
      job.data.message = job.cancellationRequested
        ? 'Export cancelled. Your scene is unchanged.'
        : 'The video could not be created. Please try again. If it keeps failing, check the local server console.';
      if (!job.cancellationRequested) console.error('[video export]', error);
      await rm(job.output, { force: true }).catch(() => {});
    } finally {
      job.cancel = undefined;
    }
  }
}
