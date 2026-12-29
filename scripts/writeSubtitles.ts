import { writeFileSync } from 'node:fs';
import { subtitles } from '../src/data/junibot';

function timestamp(seconds: number) {
  const milliseconds = Math.round(seconds * 1000);
  const pad = (value: number, size = 2) => String(value).padStart(size, '0');
  return `${pad(Math.floor(milliseconds / 3600000))}:${pad(Math.floor(milliseconds / 60000) % 60)}:${pad(Math.floor(milliseconds / 1000) % 60)},${pad(milliseconds % 1000, 3)}`;
}

writeFileSync(
  'public/junibot/subtitles.srt',
  subtitles
    .map(
      (cue, index) =>
        `${index + 1}\n${timestamp(cue.from)} --> ${timestamp(cue.to)}\n${cue.text}\n`,
    )
    .join('\n'),
);
console.log('Wrote Junibot subtitles.');
