import assert from 'node:assert/strict';
import type { IncomingMessage } from 'node:http';
import { test } from 'node:test';
import { chapters, subtitles } from '../src/data/junibot';
import { videoPresets } from '../src/video/config';
import { isLocalRequest, parseVideoInput } from './renderInput';

test('accepts both fixed video formats without arbitrary rendering options', () => {
  for (const format of ['instagram', 'youtube'])
    assert.deepEqual(
      parseVideoInput({
        title: '  Junibot  ',
        accent: '#e85d54',
        format,
        output: '../../file',
      }),
      { title: 'Junibot', accent: '#e85d54', format },
    );
});
test('rejects empty or overlong text, invalid colours and unknown video formats', () => {
  for (const value of [
    null,
    {},
    { title: ' ', accent: '#aabbcc', format: 'instagram' },
    { title: 'a'.repeat(49), accent: '#aabbcc', format: 'youtube' },
    { title: 'Hello', accent: 'url(https://example.com)', format: 'instagram' },
    { title: 'Hello', accent: '#aabbcc', format: '../../other' },
  ])
    assert.throws(() => parseVideoInput(value));
});
function request(address: string, host: string, origin?: string) {
  return {
    socket: { remoteAddress: address },
    headers: { host, origin },
  } as IncomingMessage;
}
test('allows loopback clients and rejects cross-origin and remote requests', () => {
  assert.equal(
    isLocalRequest(request('::1', 'localhost:3000', 'http://localhost:3000')),
    true,
  );
  assert.equal(isLocalRequest(request('127.0.0.1', '127.0.0.1:3000')), true);
  assert.equal(isLocalRequest(request('192.168.1.9', 'localhost:3000')), false);
  assert.equal(isLocalRequest(request('::1', 'attacker.example:3000')), false);
  assert.equal(
    isLocalRequest(
      request('::1', 'localhost:3000', 'https://attacker.example'),
    ),
    false,
  );
});
test('both aspect ratios cover the same forty-second story with uninterrupted subtitles', () => {
  assert.equal(
    videoPresets.instagram.width / videoPresets.instagram.height,
    9 / 16,
  );
  assert.equal(
    videoPresets.youtube.width / videoPresets.youtube.height,
    16 / 9,
  );
  for (const preset of Object.values(videoPresets))
    assert.equal(preset.durationInFrames / preset.fps, 40);
  for (const sequence of [chapters, subtitles]) {
    assert.equal(sequence[0].from, 0);
    assert.equal(sequence.at(-1)?.to, 40);
    for (let i = 1; i < sequence.length; i++)
      assert.equal(sequence[i].from, sequence[i - 1].to);
  }
});
