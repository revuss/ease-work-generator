import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { kitTheme } from '../../components/library/theme';
import { brand, type Chapter } from '../../data/junibot';
import type { VideoProps } from '../config';
import { ReelStage } from './ReelStage';
import { SceneDetail } from './SceneDetail';

export function ReelScene({
  chapter,
  index,
  title,
  accent,
}: VideoProps & { chapter: Chapter; index: number }) {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const portrait = height > width;
  const enter = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill
      style={{
        color: brand.brown,
        fontFamily: kitTheme.fontFamily,
        opacity: enter,
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: portrait ? 48 : 58,
          top: portrait ? 26 : 8,
          width: 195,
          height: 100,
        }}
      >
        <Img
          src={staticFile('junibot/junibuild-logo.webp')}
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        />
      </div>
      <div
        style={{
          position: 'absolute',
          right: portrait ? 48 : 58,
          top: portrait ? 65 : 46,
          fontSize: 15,
          letterSpacing: 2,
          color: '#947565',
        }}
      >
        ILLUSTRATIVE SCENES
      </div>
      <div
        style={{
          position: 'absolute',
          left: portrait ? 55 : 62,
          top: portrait ? 168 : 145,
          width: portrait ? 620 : 525,
          transform: `translateY(${(1 - enter) * 15}px)`,
        }}
      >
        <div
          style={{
            fontSize: portrait ? 17 : 14,
            letterSpacing: 2.2,
            color: accent,
            fontWeight: 750,
            marginBottom: 22,
          }}
        >
          {chapter.eyebrow}
        </div>
        <div
          style={{
            whiteSpace: 'pre-line',
            fontSize: portrait ? 69 : 65,
            fontWeight: 800,
            letterSpacing: -3.4,
            lineHeight: 1.03,
          }}
        >
          {chapter.id === 'follow' ? (
            <>
              <span style={{ color: accent }}>{title}.</span>
              <br />
              Small parts.
              <br />
              Big discoveries.
            </>
          ) : (
            chapter.title.split('\n').map((line, i) => (
              <div key={line} style={{ color: i === 1 ? accent : brand.brown }}>
                {line}
              </div>
            ))
          )}
        </div>
        {!portrait && chapter.id !== 'follow' ? (
          <p
            style={{
              fontSize: 21,
              color: '#897264',
              lineHeight: 1.5,
              marginTop: 24,
            }}
          >
            {chapter.note}
          </p>
        ) : null}
      </div>
      <ReelStage chapter={chapter} accent={accent} />
      <SceneDetail chapter={chapter} portrait={portrait} accent={accent} />
      <div
        style={{
          position: 'absolute',
          left: portrait ? 55 : 62,
          bottom: portrait ? 59 : 15,
          fontSize: portrait ? 16 : 12,
          letterSpacing: 1.5,
          color: '#947565',
        }}
      >
        {String(index + 1).padStart(2, '0')} / 06{' '}
        <span style={{ marginLeft: 20 }}>{chapter.label.toUpperCase()}</span>
      </div>
      <div
        style={{
          position: 'absolute',
          right: portrait ? 55 : 62,
          bottom: portrait ? 59 : 15,
          fontSize: portrait ? 16 : 12,
          color: '#947565',
        }}
      >
        junibuild.com
      </div>
    </AbsoluteFill>
  );
}
