import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { createImageApi } from './imageApi';

test('lists nested images, serves bytes, rejects escapes and physically deletes only the selected fixture', async () => {
  const temporaryRoot = await mkdtemp(path.join(tmpdir(), 'junibot-images-'));
  const folder = path.join(temporaryRoot, 'assets', 'static');
  await mkdir(path.join(folder, 'nested'), { recursive: true });
  const first = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aBZkAAAAASUVORK5CYII=',
    'base64',
  );
  await writeFile(path.join(folder, 'first.png'), first);
  await writeFile(path.join(folder, 'nested', 'second.PNG'), first);
  await writeFile(path.join(folder, 'notes.txt'), 'Not an image');
  await writeFile(path.join(temporaryRoot, 'outside.png'), first);
  const api = createImageApi(temporaryRoot);
  const server = createServer((request, response) => {
    void api(request, response, () => {
      response.writeHead(404);
      response.end();
    });
  });
  try {
    await new Promise<void>((resolve) =>
      server.listen(0, '127.0.0.1', resolve),
    );
    const address = server.address();
    assert.ok(address && typeof address !== 'string');
    const base = `http://127.0.0.1:${address.port}`;
    const list = await fetch(`${base}/api/images`);
    assert.equal(list.status, 200);
    const { images } = await list.json();
    assert.deepEqual(
      images.map((image: { path: string }) => image.path),
      ['first.png', 'nested/second.PNG'],
    );
    const image = await fetch(`${base}${images[0].url}`);
    assert.equal(image.headers.get('content-type'), 'image/png');
    assert.deepEqual(Buffer.from(await image.arrayBuffer()), first);
    for (const input of [
      '../outside.png',
      '/outside.png',
      'nested\\second.PNG',
      'first.png:stream',
    ]) {
      const response = await fetch(
        `${base}/api/images/file?path=${encodeURIComponent(input)}`,
        { method: 'DELETE', headers: { 'Content-Type': 'application/json' } },
      );
      assert.equal(response.status, 400);
    }
    const denied = await fetch(`${base}/api/images/file?path=first.png`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Origin: 'https://other.example',
      },
    });
    assert.equal(denied.status, 403);
    const result = await fetch(`${base}/api/images/file?path=first.png`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
    });
    assert.equal(result.status, 200);
    await assert.rejects(readFile(path.join(folder, 'first.png')), {
      code: 'ENOENT',
    });
    assert.deepEqual(
      await readFile(path.join(folder, 'nested', 'second.PNG')),
      first,
    );
    assert.deepEqual(
      await readFile(path.join(temporaryRoot, 'outside.png')),
      first,
    );
    const after = await fetch(`${base}/api/images`).then((response) =>
      response.json(),
    );
    assert.deepEqual(
      after.images.map((entry: { path: string }) => entry.path),
      ['nested/second.PNG'],
    );
    const missing = await fetch(`${base}/api/images/file?path=first.png`);
    assert.equal(missing.status, 404);
  } finally {
    await new Promise<void>((resolve, reject) =>
      server.close((error) => (error ? reject(error) : resolve())),
    );
    const relative = path.relative(tmpdir(), temporaryRoot);
    assert.ok(
      relative.startsWith('junibot-images-') && !relative.includes(path.sep),
    );
    await rm(temporaryRoot, { recursive: true, force: true });
  }
});
