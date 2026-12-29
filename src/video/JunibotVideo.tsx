import './fonts';
import { AbsoluteFill, Sequence, useVideoConfig } from 'remotion';
import { brand, chapters } from '../data/junibot';
import type { VideoProps } from './config';
import { ReelScene } from './junibot/ReelScene';
import { Subtitle } from './junibot/Subtitle';

export function JunibotVideo(props: VideoProps) {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill
      style={{
        backgroundColor: brand.cream,
        backgroundImage: 'radial-gradient(#e9d6c2 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
    >
      {chapters.map((chapter, index) => (
        <Sequence
          key={chapter.id}
          from={chapter.from * fps}
          durationInFrames={(chapter.to - chapter.from) * fps}
        >
          <ReelScene chapter={chapter} index={index} {...props} />
        </Sequence>
      ))}
      <Subtitle />
    </AbsoluteFill>
  );
}
