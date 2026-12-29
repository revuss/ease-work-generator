import { kitTheme } from '../theme';

const brand = kitTheme.colours;

export function Gear({
  rotation = 0,
  colour = brand.gold,
}: {
  rotation?: number;
  colour?: string;
}) {
  return (
    <group rotation={[0, 0, rotation]}>
      <mesh>
        <torusGeometry args={[0.58, 0.18, 8, 24]} />
        <meshStandardMaterial color={colour} metalness={0.15} roughness={0.4} />
      </mesh>
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i * Math.PI) / 5;
        return (
          <mesh
            key={a}
            position={[Math.cos(a) * 0.77, Math.sin(a) * 0.77, 0]}
            rotation={[0, 0, a]}
          >
            <boxGeometry args={[0.3, 0.24, 0.27]} />
            <meshStandardMaterial color={colour} />
          </mesh>
        );
      })}
    </group>
  );
}
