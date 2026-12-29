import { kitTheme } from '../theme';

const brand = kitTheme.colours;

export function Wheel({
  position,
  spin = 0,
}: {
  position: [number, number, number];
  spin?: number;
}) {
  return (
    <group position={position} rotation={[0, 0, spin]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.49, 0.49, 0.3, 20]} />
        <meshStandardMaterial color={brand.brown} roughness={0.8} />
      </mesh>
      <mesh
        position={[0, 0, position[2] > 0 ? 0.17 : -0.17]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <cylinderGeometry args={[0.28, 0.28, 0.04, 16]} />
        <meshStandardMaterial color={brand.cream} />
      </mesh>
      <mesh position={[0, 0, position[2] > 0 ? 0.2 : -0.2]}>
        <sphereGeometry args={[0.11, 12, 8]} />
        <meshStandardMaterial color={brand.coral} />
      </mesh>
    </group>
  );
}
