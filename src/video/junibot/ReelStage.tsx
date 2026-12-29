import { ThreeCanvas } from '@remotion/three';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { Bolt } from '../../components/library/three/Bolt';
import { Device } from '../../components/library/three/Device';
import { Gear } from '../../components/library/three/Gear';
import { Rover } from '../../components/library/three/Rover';
import { Screwdriver } from '../../components/library/three/Screwdriver';
import { Wrench } from '../../components/library/three/Wrench';
import { brand, type Chapter } from '../../data/junibot';

export function ReelStage({
  chapter,
  accent,
}: {
  chapter: Chapter;
  accent: string;
}) {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const portrait = height > width;
  const seconds = frame / fps;
  const explosion =
    chapter.id === 'curiosity'
      ? interpolate(frame, [0, 25, 65, 110, 149], [0, 0.4, 1, 0.5, 0], {
          extrapolateRight: 'clamp',
        })
      : 0;
  const tool = Math.min(2, Math.floor(seconds / 3));
  const stageWidth = portrait ? width : 710;
  const stageHeight = portrait ? 590 : 510;
  return (
    <div
      style={{
        position: 'absolute',
        top: portrait ? 350 : 110,
        left: portrait ? 0 : 570,
        width: stageWidth,
        height: stageHeight,
      }}
    >
      <ThreeCanvas
        width={stageWidth}
        height={stageHeight}
        camera={{ position: [4.2, 3.1, 7.3], fov: portrait ? 38 : 37 }}
        dpr={1}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.8} />
        <directionalLight position={[3, 6, 5]} intensity={2.8} />
        <directionalLight
          position={[-3, 3, -2]}
          intensity={1.2}
          color="#ffd4b5"
        />
        <mesh position={[0, -0.61, 0]}>
          <cylinderGeometry args={[3.1, 3.1, 0.14, 48]} />
          <meshStandardMaterial color={brand.paper} roughness={1} />
        </mesh>
        {chapter.id === 'build' ? (
          <>
            <group
              position={[0.35, 1, 0]}
              rotation={[0, seconds * 0.35, 0]}
              scale={1.6}
            >
              {tool === 0 ? (
                <Gear rotation={seconds * 0.3} />
              ) : tool === 1 ? (
                <Screwdriver accent={accent} />
              ) : (
                <Wrench />
              )}
            </group>
            <group
              position={[-1.65, 0.2, 0.1]}
              rotation={[0.2, 0.4, 0.3]}
              scale={0.7}
            >
              <Bolt />
            </group>
            <group
              position={[1.6, 0.3, -0.5]}
              rotation={[0, -0.4, 0]}
              scale={0.43}
            >
              <Rover accent={accent} />
            </group>
          </>
        ) : chapter.id === 'parents' ? (
          <>
            <group
              position={[-0.65, 0.1, 0]}
              rotation={[0, -0.2, 0]}
              scale={0.88}
            >
              <Device />
            </group>
            <group
              position={[1.75, -0.2, 0.6]}
              rotation={[0, -0.5, 0]}
              scale={0.48}
            >
              <Rover accent={accent} />
            </group>
          </>
        ) : (
          <group
            position={[
              chapter.id === 'follow'
                ? interpolate(frame, [0, 149], [-0.75, 0.5], {
                    extrapolateRight: 'clamp',
                  })
                : 0,
              0,
              0,
            ]}
            rotation={[0, -0.25 + Math.sin(seconds * 0.7) * 0.08, 0]}
            scale={0.95}
          >
            <Rover
              explosion={explosion}
              spin={chapter.id === 'follow' ? seconds * 2 : 0}
              accent={accent}
            />
          </group>
        )}
      </ThreeCanvas>
    </div>
  );
}
