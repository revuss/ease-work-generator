import { RoundedBox } from '@react-three/drei';
import { kitTheme } from '../theme';

const brand = kitTheme.colours;

import { Wheel } from './Wheel';

export function Rover({
  explosion = 0,
  spin = 0,
  accent = brand.coral,
}: {
  explosion?: number;
  spin?: number;
  accent?: string;
}) {
  return (
    <group>
      <RoundedBox
        args={[2.3, 0.65, 1.5]}
        radius={0.22}
        smoothness={2}
        position={[0, 0.35, 0]}
      >
        <meshStandardMaterial color={brand.cream} roughness={0.4} />
      </RoundedBox>
      <RoundedBox
        args={[1.7, 0.26, 1.2]}
        radius={0.1}
        smoothness={2}
        position={[0, 0.78 + explosion * 0.5, 0]}
      >
        <meshStandardMaterial color={accent} />
      </RoundedBox>
      <group position={[0, 1.25 + explosion * 1.15, 0]}>
        <RoundedBox args={[1.6, 1.05, 1.05]} radius={0.34} smoothness={2}>
          <meshStandardMaterial color={brand.cream} roughness={0.35} />
        </RoundedBox>
        <RoundedBox
          args={[1.27, 0.67, 0.09]}
          radius={0.25}
          smoothness={2}
          position={[0, 0, 0.54]}
        >
          <meshStandardMaterial color={brand.brown} roughness={0.3} />
        </RoundedBox>
        {[-0.32, 0.32].map((x) => (
          <mesh key={x} position={[x, 0.04, 0.61]}>
            <sphereGeometry args={[0.12, 16, 10]} />
            <meshBasicMaterial color={accent} />
          </mesh>
        ))}
        <mesh position={[0, 0.71, 0]}>
          <cylinderGeometry args={[0.035, 0.035, 0.45, 8]} />
          <meshStandardMaterial color={brand.brown} />
        </mesh>
        <mesh position={[0, 0.97, 0]}>
          <sphereGeometry args={[0.14, 16, 10]} />
          <meshStandardMaterial color={accent} />
        </mesh>
        {[-0.88, 0.88].map((x) => (
          <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.2, 0.2, 0.13, 16]} />
            <meshStandardMaterial color={accent} />
          </mesh>
        ))}
      </group>
      {[-0.82, 0.82].flatMap((x) =>
        [-1, 1].map((side) => (
          <Wheel
            key={`${x}-${side}`}
            position={[
              x + Math.sign(x) * explosion * 0.3,
              0,
              side * (0.92 + explosion * 0.8),
            ]}
            spin={spin}
          />
        )),
      )}
      <mesh position={[0, 0.35, 0.78]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 0.08, 16]} />
        <meshStandardMaterial color={accent} />
      </mesh>
    </group>
  );
}
