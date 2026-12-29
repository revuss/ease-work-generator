import assert from 'node:assert/strict';
import {
  mkdir,
  mkdtemp,
  readFile,
  rm,
  unlink,
  writeFile,
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import type { ExportJob } from '../src/types/export';
import { loadSavedExports, saveCompletedExport } from './savedExports';

test('a fresh checkout loads versioned videos, newer renders win, and completed renders become tracked assets', async () => {
  const root = await mkdtemp(path.join(tmpdir(), 'junibot-exports-'));
  const assetFolder = path.join(root, 'assets', 'videos');
  const localFolder = path.join(root, 'out', 'exports');
  const original: ExportJob = {
    id: '11111111-1111-4111-8111-111111111111',
    format: 'instagram',
    title: 'Junibot',
    accent: '#e85d54',
    status: 'complete',
    progress: 100,
    message: 'Ready',
    createdAt: '2026-12-01T00:00:00.000Z',
    fileName: 'junibot-instagram.mp4',
  };
  const newer: ExportJob = {
    ...original,
    id: '22222222-2222-4222-8222-222222222222',
    title: 'Updated Junibot',
    createdAt: '2026-12-02T00:00:00.000Z',
  };
  try {
    await mkdir(assetFolder, { recursive: true });
    const assetPath = path.join(assetFolder, 'junibot-instagram.mp4');
    await writeFile(assetPath, 'original video fixture');
    await writeFile(
      path.join(assetFolder, 'instagram.json'),
      JSON.stringify(original),
    );
    assert.equal(loadSavedExports(root)[0].output, assetPath);
    assert.equal(loadSavedExports(root)[0].data.title, 'Junibot');
    await mkdir(localFolder, { recursive: true });
    const localPath = path.join(localFolder, `${newer.id}.mp4`);
    await writeFile(localPath, 'updated video fixture');
    await writeFile(
      path.join(localFolder, 'instagram.json'),
      JSON.stringify(newer),
    );
    assert.equal(loadSavedExports(root)[0].output, localPath);
    await saveCompletedExport(root, newer, localPath);
    assert.equal(await readFile(assetPath, 'utf8'), 'updated video fixture');
    assert.equal(
      JSON.parse(
        await readFile(path.join(assetFolder, 'instagram.json'), 'utf8'),
      ).id,
      newer.id,
    );
    await unlink(localPath);
    assert.equal(loadSavedExports(root)[0].output, assetPath);
    assert.equal(loadSavedExports(root)[0].data.title, 'Updated Junibot');
    await writeFile(
      path.join(localFolder, 'instagram.json'),
      'broken metadata',
    );
    assert.equal(loadSavedExports(root)[0].output, assetPath);
  } finally {
    const relative = path.relative(tmpdir(), root);
    assert.ok(
      relative.startsWith('junibot-exports-') && !relative.includes(path.sep),
    );
    await rm(root, { recursive: true, force: true });
  }
});
