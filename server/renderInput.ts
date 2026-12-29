import type { IncomingMessage } from 'node:http';
import type { VideoProps } from '../src/video/config';

export function isLocalRequest(request: IncomingMessage) {
  const address = request.socket.remoteAddress;
  if (!['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(address ?? ''))
    return false;
  try {
    const host = new URL(`http://${request.headers.host}`);
    if (!['localhost', '127.0.0.1', '[::1]'].includes(host.hostname))
      return false;
    const origin = request.headers.origin;
    return !origin || new URL(origin).host === host.host;
  } catch {
    return false;
  }
}

export function parseVideoInput(value: unknown): VideoProps {
  if (!value || typeof value !== 'object')
    throw new Error('Please enter a title and select a colour.');
  const { title, accent, format } = value as Record<string, unknown>;
  if (typeof title !== 'string' || !title.trim() || title.trim().length > 48) {
    throw new Error('Enter a scene title between 1 and 48 characters.');
  }
  if (typeof accent !== 'string' || !/^#[0-9a-f]{6}$/i.test(accent)) {
    throw new Error('Select a valid object colour.');
  }
  if (format !== 'instagram' && format !== 'youtube')
    throw new Error('Choose Instagram Reel or YouTube Video.');
  return { title: title.trim(), accent, format };
}

export async function readVideoInput(request: IncomingMessage) {
  if (!request.headers['content-type']?.startsWith('application/json')) {
    throw new Error('The export request must use JSON.');
  }
  let text = '';
  for await (const chunk of request) {
    text += chunk.toString();
    if (Buffer.byteLength(text) > 4096)
      throw new Error('The export request is too large.');
  }
  try {
    return parseVideoInput(JSON.parse(text));
  } catch (error) {
    if (error instanceof SyntaxError)
      throw new Error('The export request could not be read.', {
        cause: error,
      });
    throw error;
  }
}
