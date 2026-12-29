export function Bolt() {
  return (
    <group>
      <mesh position={[0, 0.37, 0]}>
        <cylinderGeometry args={[0.34, 0.34, 0.25, 6]} />
        <meshStandardMaterial
          color="#a4acb7"
          metalness={0.45}
          roughness={0.3}
        />
      </mesh>
      <mesh position={[0, -0.17, 0]}>
        <cylinderGeometry args={[0.14, 0.14, 0.85, 12]} />
        <meshStandardMaterial color="#bcc4cf" metalness={0.4} roughness={0.4} />
      </mesh>
      {[-0.42, -0.25, -0.08, 0.09].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.15, 0.03, 5, 12]} />
          <meshStandardMaterial color="#8d96a3" />
        </mesh>
      ))}
    </group>
  );
}
