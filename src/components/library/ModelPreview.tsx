import { OrbitControls } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import type { ModelId } from './catalog';
import { kitTheme } from './theme';
import { Bolt } from './three/Bolt';
import { Device } from './three/Device';
import { Gear } from './three/Gear';
import { Rover } from './three/Rover';
import { Screwdriver } from './three/Screwdriver';
import { Wheel } from './three/Wheel';
import { Wrench } from './three/Wrench';

export default function ModelPreview({
  model,
  accent,
  explosion,
}: {
  model: ModelId;
  accent: string;
  explosion: number;
}) {
  return (
    <div className="library-model-preview">
      <Canvas
        frameloop="demand"
        camera={{ position: [4.5, 3, 7.5], fov: 38 }}
        dpr={[1, 1.25]}
      >
        <color attach="background" args={[kitTheme.colours.paper]} />
        <ambientLight intensity={1.8} />
        <directionalLight position={[3, 6, 5]} intensity={2.5} />
        <group>
          {model === 'rover' ? (
            <Rover accent={accent} explosion={explosion} />
          ) : model === 'wheel' ? (
            <group position={[0, 0.7, 0]} scale={2}>
              <Wheel position={[0, 0, 1]} />
            </group>
          ) : model === 'gear' ? (
            <group position={[0, 0.7, 0]} scale={1.7}>
              <Gear colour={accent} />
            </group>
          ) : model === 'bolt' ? (
            <group position={[0, 0.7, 0]} scale={2}>
              <Bolt />
            </group>
          ) : model === 'screwdriver' ? (
            <group position={[0, 0.7, 0]} scale={1.6}>
              <Screwdriver accent={accent} />
            </group>
          ) : model === 'wrench' ? (
            <group position={[0, 0.7, 0]} scale={1.6}>
              <Wrench />
            </group>
          ) : (
            <Device />
          )}
        </group>
        <OrbitControls
          makeDefault
          target={[0, 0.8, 0]}
          minDistance={3}
          maxDistance={14}
          maxPolarAngle={Math.PI / 2.05}
        />
      </Canvas>
    </div>
  );
}
