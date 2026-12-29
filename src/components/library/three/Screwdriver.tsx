import { RoundedBox } from '@react-three/drei';
import { kitTheme } from '../theme';

const brand = kitTheme.colours;

export function Screwdriver({ accent = brand.coral }: { accent?: string }) {
  return (
    <group rotation={[0, 0, -0.4]}>
      <RoundedBox
        args={[0.47, 0.9, 0.42]}
        radius={0.15}
        smoothness={2}
        position={[0, 0.4, 0]}
      >
        <meshStandardMaterial color={accent} roughness={0.4} />
      </RoundedBox>
      <mesh position={[0, -0.45, 0]}>
        <cylinderGeometry args={[0.075, 0.075, 0.9, 10]} />
        <meshStandardMaterial
          color="#b9c1cd"
          metalness={0.65}
          roughness={0.25}
        />
      </mesh>
      <mesh position={[0, -0.94, 0]}>
        <boxGeometry args={[0.2, 0.2, 0.06]} />
        <meshStandardMaterial color="#8994a5" metalness={0.4} />
      </mesh>
    </group>
  );
}
