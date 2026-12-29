import { OrbitControls } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { Physics, RigidBody } from '@react-three/rapier';
import { Suspense } from 'react';

export default function PhysicsPreview() {
  return (
    <section
      className="physics-canvas"
      aria-label="Interactive physics scene with three falling balls. Drag to orbit the camera."
    >
      <Canvas
        camera={{ position: [5, 4, 7], fov: 40 }}
        dpr={[1, 1.25]}
        gl={{ antialias: true }}
      >
        <color attach="background" args={['#101522']} />
        <ambientLight intensity={1.2} />
        <directionalLight position={[3, 6, 4]} intensity={3} />
        <Suspense fallback={null}>
          <Physics timeStep={1 / 60}>
            {[-1.3, 0, 1.3].map((x, index) => (
              <RigidBody
                key={x}
                colliders="ball"
                position={[x, 3 + index, 0]}
                restitution={0.7}
              >
                <mesh>
                  <sphereGeometry args={[0.5, 24, 24]} />
                  <meshStandardMaterial
                    color={['#a9b7ff', '#f0b18d', '#a8d5bc'][index]}
                    roughness={0.3}
                    metalness={0.2}
                  />
                </mesh>
              </RigidBody>
            ))}
            <RigidBody type="fixed" colliders="cuboid" position={[0, -0.25, 0]}>
              <mesh>
                <boxGeometry args={[9, 0.5, 9]} />
                <meshStandardMaterial color="#232d42" />
              </mesh>
            </RigidBody>
          </Physics>
        </Suspense>
        <OrbitControls
          makeDefault
          target={[0, 1, 0]}
          enableZoom={false}
          maxPolarAngle={Math.PI / 2.1}
        />
      </Canvas>
    </section>
  );
}
