import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import type { ServerResponse } from 'node:http';
import type { RequestHandler } from '@rsbuild/core';
import { isLocalRequest, readVideoInput } from './renderInput';
import { RenderJobs } from './renderJobs';

function json(response: ServerResponse, status: number, data: unknown) {
  response.writeHead(status, {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  response.end(JSON.stringify(data));
}

export function createRenderApi(root: string): RequestHandler {
  const jobs = new RenderJobs(root);
  return async (request, response, next) => {
    const pathname = (request.url ?? '').split('?')[0];
    if (!pathname.startsWith('/api/exports')) return next();
    if (!isLocalRequest(request))
      return json(response, 403, {
        error: 'Video exports are available only from this computer.',
      });
    try {
      if (pathname === '/api/exports/current' && request.method === 'GET') {
        const selectedFormat = new URL(
          request.url ?? '',
          'http://localhost',
        ).searchParams.get('format');
        const format =
          selectedFormat === 'instagram' || selectedFormat === 'youtube'
            ? selectedFormat
            : undefined;
        return json(response, 200, { job: jobs.current(format) });
      }
      if (pathname === '/api/exports' && request.method === 'POST') {
        const input = await readVideoInput(request);
        const job = jobs.create(input);
        return job
          ? json(response, 202, { job })
          : json(response, 409, {
              error:
                'Another export is running. Wait for it to finish or cancel it first.',
            });
      }
      const match = /^\/api\/exports\/([0-9a-f-]{36})(\/file)?$/.exec(pathname);
      if (!match) return json(response, 404, { error: 'Export not found.' });
      const job = jobs.get(match[1]);
      if (!job)
        return json(response, 404, {
          error: 'This export is no longer available. Please create it again.',
        });
      if (request.method === 'DELETE' && !match[2]) {
        jobs.cancel(match[1]);
        return json(response, 200, { job: job.data });
      }
      if (request.method === 'GET' && !match[2])
        return json(response, 200, { job: job.data });
      if ((request.method === 'GET' || request.method === 'HEAD') && match[2]) {
        if (job.data.status !== 'complete')
          return json(response, 409, { error: 'Your video is not ready yet.' });
        const info = await stat(job.output);
        response.writeHead(200, {
          'Content-Type': 'video/mp4',
          'Content-Length': info.size,
          'Content-Disposition': `attachment; filename="${job.data.fileName}"`,
          'Cache-Control': 'no-store',
          'X-Content-Type-Options': 'nosniff',
        });
        if (request.method === 'HEAD') return response.end();
        const stream = createReadStream(job.output);
        stream.on('error', () => response.destroy());
        response.on('close', () => stream.destroy());
        stream.pipe(response);
        return;
      }
      return json(response, 405, { error: 'This action is not supported.' });
    } catch (error) {
      if (!response.headersSent)
        json(response, 400, {
          error:
            error instanceof Error
              ? error.message
              : 'The export request failed.',
        });
    }
  };
}
