import { RoundedBox } from '@react-three/drei';
import { kitTheme } from '../theme';

const brand = kitTheme.colours;

export function Device() {
  return (
    <group>
      <RoundedBox
        args={[3.5, 2.2, 0.18]}
        radius={0.16}
        smoothness={2}
        position={[0, 0.6, 0]}
      >
        <meshStandardMaterial color={brand.brown} />
      </RoundedBox>
      <RoundedBox
        args={[3.15, 1.82, 0.03]}
        radius={0.08}
        smoothness={2}
        position={[0, 0.6, 0.11]}
      >
        <meshBasicMaterial color={brand.cream} />
      </RoundedBox>
      {[0, 1, 2].map((i) => (
        <RoundedBox
          key={i}
          args={[2.25 - i * 0.35, 0.18, 0.04]}
          radius={0.05}
          smoothness={1}
          position={[-0.2, 1.1 - i * 0.48, 0.14]}
        >
          <meshBasicMaterial
            color={[brand.coral, brand.gold, brand.green][i]}
          />
        </RoundedBox>
      ))}
      <RoundedBox
        args={[3.85, 0.15, 2.2]}
        radius={0.1}
        smoothness={2}
        position={[0, -0.56, 0.8]}
      >
        <meshStandardMaterial color="#dac8b6" />
      </RoundedBox>
    </group>
  );
}
