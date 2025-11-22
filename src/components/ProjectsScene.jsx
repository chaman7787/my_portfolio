import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Torus, Octahedron } from '@react-three/drei';

export function FloatingGeometry({ position, type = 'sphere', color }) {
  const meshRef = useRef();

  useFrame((state) => {
    meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.3;
    meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.5;
    meshRef.current.position.y = position[1] + Math.sin(state.clock.getElapsedTime() + position[0]) * 0.3;
  });

  const GeometryComponent = type === 'sphere' ? Sphere : type === 'torus' ? Torus : Octahedron;
  const args = type === 'torus' ? [0.5, 0.2, 16, 32] : [0.6, 32, 32];

  return (
    <GeometryComponent ref={meshRef} args={args} position={position}>
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.3}
        metalness={0.9}
        roughness={0.1}
        wireframe={type === 'octahedron'}
      />
    </GeometryComponent>
  );
}

export function ProjectsBackground() {
  return (
    <>
      <FloatingGeometry position={[-3, 0, -2]} type="sphere" color="#8B5CF6" />
      <FloatingGeometry position={[3, 1, -3]} type="torus" color="#EC4899" />
      <FloatingGeometry position={[0, -1, -4]} type="octahedron" color="#60A5FA" />
      <FloatingGeometry position={[-2, -2, -2]} type="sphere" color="#10B981" />
    </>
  );
}
