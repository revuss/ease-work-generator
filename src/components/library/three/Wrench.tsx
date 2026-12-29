import { RoundedBox } from '@react-three/drei';

export function Wrench() {
  return (
    <group rotation={[0, 0, 0.4]}>
      <RoundedBox args={[0.24, 1.4, 0.18]} radius={0.08} smoothness={2}>
        <meshStandardMaterial
          color="#a5b1c1"
          metalness={0.45}
          roughness={0.35}
        />
      </RoundedBox>
      <mesh position={[0, 0.83, 0]} rotation={[0, 0, -Math.PI / 4]}>
        <torusGeometry args={[0.34, 0.13, 8, 20, Math.PI * 1.5]} />
        <meshStandardMaterial
          color="#b8c2ce"
          metalness={0.45}
          roughness={0.3}
        />
      </mesh>
      <mesh position={[0, -0.8, 0]}>
        <torusGeometry args={[0.2, 0.1, 8, 16]} />
        <meshStandardMaterial color="#a5b1c1" metalness={0.45} />
      </mesh>
    </group>
  );
}
