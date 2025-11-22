import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float, Icosahedron } from '@react-three/drei';
import * as THREE from 'three';

export function FloatingShape() {
  const meshRef = useRef();

  useFrame((state) => {
    meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
    meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
  });

  return (
    <Float speed={2} rotationIntensity={2} floatIntensity={3}>
      <Sphere ref={meshRef} args={[1, 100, 100]} scale={2.8}>
        <MeshDistortMaterial
          color="#8B5CF6"
          attach="material"
          distort={0.6}
          speed={3}
          roughness={0}
          metalness={1}
        />
      </Sphere>
    </Float>
  );
}

export function ParticleField() {
  const particlesRef = useRef();
  const count = 2000;

  const particles = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  
  for (let i = 0; i < count; i++) {
    particles[i * 3] = (Math.random() - 0.5) * 60;
    particles[i * 3 + 1] = (Math.random() - 0.5) * 60;
    particles[i * 3 + 2] = (Math.random() - 0.5) * 60;
    
    const color = new THREE.Color();
    color.setHSL(Math.random() * 0.3 + 0.7, 0.8, 0.6);
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }

  useFrame((state) => {
    particlesRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
    particlesRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.1;
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particles}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export function AnimatedTorus() {
  const torusRef = useRef();

  useFrame((state) => {
    torusRef.current.rotation.x += 0.01;
    torusRef.current.rotation.y += 0.005;
    torusRef.current.position.y = Math.sin(state.clock.getElapsedTime()) * 0.5;
  });

  return (
    <mesh ref={torusRef} position={[4, 0, -4]}>
      <torusGeometry args={[1.2, 0.4, 16, 100]} />
      <meshStandardMaterial
        color="#EC4899"
        emissive="#EC4899"
        emissiveIntensity={0.8}
        roughness={0.1}
        metalness={1}
      />
    </mesh>
  );
}

export function FloatingCubes() {
  const groupRef = useRef();
  
  useFrame((state) => {
    groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.15;
  });

  const cubes = Array.from({ length: 8 }, (_, i) => ({
    position: [
      Math.cos((i / 8) * Math.PI * 2) * 4,
      Math.sin((i / 8) * Math.PI * 2) * 2,
      -4
    ],
    scale: 0.3 + Math.random() * 0.4,
    rotation: [i * 0.5, i * 0.3, 0],
    color: ['#60A5FA', '#8B5CF6', '#EC4899', '#10B981'][i % 4]
  }));

  return (
    <group ref={groupRef}>
      {cubes.map((cube, i) => (
        <Float key={i} speed={2 + i * 0.5} rotationIntensity={2} floatIntensity={2}>
          <Icosahedron args={[cube.scale, 0]} position={cube.position}>
            <meshStandardMaterial
              color={cube.color}
              emissive={cube.color}
              emissiveIntensity={0.5}
              metalness={1}
              roughness={0}
              wireframe={i % 2 === 0}
            />
          </Icosahedron>
        </Float>
      ))}
    </group>
  );
}

export function DNA() {
  const dnaRef = useRef();
  
  useFrame((state) => {
    dnaRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
  });

  const helixPoints = [];
  const segments = 60;
  
  for (let i = 0; i < segments; i++) {
    const angle = (i / segments) * Math.PI * 6;
    const y = (i / segments) * 5 - 2.5;
    helixPoints.push({
      position: [Math.cos(angle) * 1, y, Math.sin(angle) * 1],
      position2: [Math.cos(angle + Math.PI) * 1, y, Math.sin(angle + Math.PI) * 1]
    });
  }

  return (
    <group ref={dnaRef} position={[-5, 0, -3]}>
      {helixPoints.map((point, i) => (
        <group key={i}>
          <Float speed={3} rotationIntensity={0} floatIntensity={0.5}>
            <mesh position={point.position}>
              <sphereGeometry args={[0.1, 16, 16]} />
              <meshStandardMaterial 
                color="#10B981" 
                emissive="#10B981" 
                emissiveIntensity={0.8}
                metalness={0.8}
              />
            </mesh>
          </Float>
          <Float speed={3} rotationIntensity={0} floatIntensity={0.5}>
            <mesh position={point.position2}>
              <sphereGeometry args={[0.1, 16, 16]} />
              <meshStandardMaterial 
                color="#F59E0B" 
                emissive="#F59E0B" 
                emissiveIntensity={0.8}
                metalness={0.8}
              />
            </mesh>
          </Float>
        </group>
      ))}
    </group>
  );
}

export function OrbitalRings() {
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();

  useFrame((state) => {
    ring1Ref.current.rotation.z = state.clock.getElapsedTime() * 0.4;
    ring2Ref.current.rotation.x = state.clock.getElapsedTime() * 0.6;
    ring3Ref.current.rotation.y = state.clock.getElapsedTime() * 0.5;
  });

  return (
    <group position={[0, -1.5, -3]}>
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2.5, 0.08, 16, 100]} />
        <meshStandardMaterial 
          color="#8B5CF6" 
          emissive="#8B5CF6" 
          emissiveIntensity={1}
          metalness={1}
          roughness={0}
        />
      </mesh>
      <mesh ref={ring2Ref}>
        <torusGeometry args={[3, 0.08, 16, 100]} />
        <meshStandardMaterial 
          color="#EC4899" 
          emissive="#EC4899" 
          emissiveIntensity={1}
          metalness={1}
          roughness={0}
        />
      </mesh>
      <mesh ref={ring3Ref}>
        <torusGeometry args={[3.5, 0.08, 16, 100]} />
        <meshStandardMaterial 
          color="#60A5FA" 
          emissive="#60A5FA" 
          emissiveIntensity={1}
          metalness={1}
          roughness={0}
        />
      </mesh>
    </group>
  );
}

export function WaveGrid() {
  const gridRef = useRef();
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const positions = gridRef.current.geometry.attributes.position.array;
    
    for (let i = 0; i < positions.length; i += 3) {
      const x = positions[i];
      const z = positions[i + 2];
      positions[i + 1] = Math.sin(x * 0.5 + time) * Math.cos(z * 0.5 + time) * 0.5;
    }
    
    gridRef.current.geometry.attributes.position.needsUpdate = true;
  });

  const geometry = new THREE.PlaneGeometry(20, 20, 30, 30);

  return (
    <mesh ref={gridRef} rotation={[-Math.PI / 3, 0, 0]} position={[0, -3, -8]}>
      <primitive object={geometry} attach="geometry" />
      <meshStandardMaterial
        color="#8B5CF6"
        emissive="#8B5CF6"
        emissiveIntensity={0.4}
        wireframe
        transparent
        opacity={0.3}
      />
    </mesh>
  );
}
