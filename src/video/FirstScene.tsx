import { ThreeCanvas } from '@remotion/three';
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { kitTheme } from '../components/library/theme';
import type { VideoProps } from './config';

export function FirstScene({ title, accent }: VideoProps) {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const seconds = frame / fps;
  const opacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{ backgroundColor: '#101522', fontFamily: kitTheme.fontFamily }}
    >
      <ThreeCanvas
        width={width}
        height={height}
        camera={{ position: [0, 0.2, 6], fov: 40 }}
        dpr={1}
        gl={{ antialias: true }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[3, 4, 5]} intensity={3} />
        <directionalLight
          position={[-3, -2, 2]}
          intensity={1.5}
          color="#667bff"
        />
        <mesh
          position={[1.35, Math.sin(seconds * 1.5) * 0.12, 0]}
          rotation={[seconds * 0.3, seconds * 0.6, 0.15]}
        >
          <torusKnotGeometry args={[0.78, 0.23, 80, 12]} />
          <meshStandardMaterial
            color={accent}
            metalness={0.35}
            roughness={0.28}
          />
        </mesh>
      </ThreeCanvas>
      <AbsoluteFill
        style={{
          padding: 70,
          justifyContent: 'center',
          pointerEvents: 'none',
          opacity,
        }}
      >
        <div
          style={{
            color: accent,
            fontSize: 17,
            letterSpacing: 4,
            marginBottom: 24,
          }}
        >
          YOUR FIRST COMPOSITION
        </div>
        <div
          style={{
            color: '#fff',
            fontSize: 76,
            fontWeight: 700,
            lineHeight: 1.03,
            letterSpacing: -4,
            maxWidth: '48%',
            overflowWrap: 'anywhere',
          }}
        >
          {title}
        </div>
        <div style={{ color: '#a4adc1', fontSize: 21, marginTop: 28 }}>
          A little code. A new perspective.
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
