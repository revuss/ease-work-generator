import { createReadStream } from 'node:fs';
import type { RequestHandler } from '@rsbuild/core';
import { ImageStoreError, StaticImageStore } from './imageStore';
import { isLocalRequest } from './renderInput';

export function createImageApi(projectRoot: string): RequestHandler {
  const store = new StaticImageStore(projectRoot);
  return async (request, response, next) => {
    const pathname = (request.url ?? '').split('?')[0];
    if (pathname !== '/api/images' && !pathname.startsWith('/api/images/'))
      return next();
    response.setHeader('Cache-Control', 'no-store');
    response.setHeader('X-Content-Type-Options', 'nosniff');
    const json = (status: number, body: unknown) => {
      response.writeHead(status, { 'Content-Type': 'application/json' });
      response.end(JSON.stringify(body));
    };
    if (!isLocalRequest(request))
      return json(403, {
        error: 'Image management is available only from this computer.',
      });
    try {
      if (pathname === '/api/images' && request.method === 'GET')
        return json(200, { images: await store.list() });
      const relative = new URL(
        request.url ?? '',
        'http://localhost',
      ).searchParams.get('path');
      if (
        pathname === '/api/images/file' &&
        (request.method === 'GET' || request.method === 'HEAD')
      ) {
        const file = await store.file(relative);
        response.writeHead(200, {
          'Content-Type': file.contentType,
          'Content-Length': file.info.size,
          'Content-Disposition': 'inline',
          'Content-Security-Policy':
            "sandbox; default-src 'none'; style-src 'unsafe-inline'",
        });
        if (request.method === 'HEAD') return response.end();
        const stream = createReadStream(file.absolute);
        stream.on('error', () => response.destroy());
        response.on('close', () => stream.destroy());
        stream.pipe(response);
        return;
      }
      if (pathname === '/api/images/file' && request.method === 'DELETE') {
        if (!request.headers['content-type']?.startsWith('application/json'))
          return json(415, {
            error: 'Use the gallery to confirm an image deletion.',
          });
        await store.delete(relative);
        return json(200, { deleted: true, path: relative });
      }
      return json(
        pathname === '/api/images' || pathname === '/api/images/file'
          ? 405
          : 404,
        { error: 'This image action is not available.' },
      );
    } catch (error) {
      if (error instanceof ImageStoreError)
        return json(error.status, { error: error.message });
      console.error('[image gallery]', error);
      return json(500, {
        error:
          'The image folder could not be accessed. Check permissions and try again.',
      });
    }
  };
}
