import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { kitTheme } from '../../components/library/theme';
import { brand, subtitles } from '../../data/junibot';

export function Subtitle() {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const cue = subtitles.find(
    (item) => frame >= item.from * fps && frame < item.to * fps,
  );
  if (!cue) return null;
  const portrait = height > width;
  return (
    <AbsoluteFill
      style={{
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: portrait ? 125 : 38,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          width: portrait ? '85%' : '78%',
          minHeight: portrait ? 98 : 68,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          background: brand.brown,
          color: brand.cream,
          borderRadius: 18,
          padding: portrait ? '19px 25px' : '13px 24px',
          fontFamily: kitTheme.fontFamily,
          fontWeight: 550,
          fontSize: portrait ? 28 : 25,
          lineHeight: 1.4,
          textAlign: 'center',
        }}
      >
        {cue.text}
      </div>
    </AbsoluteFill>
  );
}
