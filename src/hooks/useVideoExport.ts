import { useCallback, useEffect, useState } from 'react';
import { type ExportJob, isExportBusy } from '../types/export';
import type { VideoFormat, VideoProps } from '../video/config';

async function requestExport(
  path: string,
  options?: RequestInit,
): Promise<ExportJob | null> {
  const response = await fetch(`/api/exports${path}`, options);
  if (!response.headers.get('content-type')?.includes('application/json')) {
    throw new Error(
      'The local export service is not ready. Refresh the page and try again.',
    );
  }
  const body = await response.json();
  if (!response.ok)
    throw new Error(body.error ?? 'Could not reach the video renderer.');
  return body.job;
}

export function useVideoExport(format: VideoFormat) {
  const [job, setJob] = useState<ExportJob | null>(null);
  const [pending, setPending] = useState(false);
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    requestExport(`/current?format=${format}`, { signal: controller.signal })
      .then(setJob)
      .catch((failure: Error) => {
        if (!controller.signal.aborted) setError(failure.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setChecking(false);
      });
    return () => controller.abort();
  }, [format]);

  const busy = isExportBusy(job);
  const id = job?.id;
  useEffect(() => {
    if (!busy || !id) return;
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout>;
    async function poll() {
      try {
        const result = await requestExport(`/${id}`, {
          signal: controller.signal,
        });
        if (!controller.signal.aborted) {
          setJob(result);
          setError('');
        }
        if (!isExportBusy(result)) return;
      } catch (failure) {
        if (controller.signal.aborted) return;
        setError(
          failure instanceof Error
            ? failure.message
            : 'Connection interrupted. Retrying…',
        );
      }
      if (!controller.signal.aborted) timer = setTimeout(poll, 1000);
    }
    void poll();
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [busy, id]);

  const create = useCallback(async (input: VideoProps) => {
    setPending(true);
    setError('');
    try {
      setJob(
        await requestExport('', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(input),
        }),
      );
    } catch (failure) {
      setError(
        failure instanceof Error
          ? failure.message
          : 'Could not start your export.',
      );
    } finally {
      setPending(false);
    }
  }, []);

  const cancel = useCallback(async () => {
    if (!job) return;
    try {
      setJob(await requestExport(`/${job.id}`, { method: 'DELETE' }));
    } catch (failure) {
      setError(
        failure instanceof Error
          ? failure.message
          : 'Could not cancel the export.',
      );
    }
  }, [job]);

  return {
    job,
    pending,
    checking,
    error,
    busy: busy || pending,
    create,
    cancel,
  };
}
