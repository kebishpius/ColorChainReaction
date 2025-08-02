import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ParticleEffectProps {
  position: [number, number, number];
  color: string;
  count?: number;
  duration?: number;
  onComplete?: () => void;
}

export function ParticleEffect({ 
  position, 
  color, 
  count = 10, 
  duration = 1000,
  onComplete 
}: ParticleEffectProps) {
  const groupRef = useRef<THREE.Group>(null);
  const startTime = useRef(Date.now());
  const particles = useRef<Array<{
    mesh: THREE.Mesh;
    velocity: THREE.Vector3;
    initialPosition: THREE.Vector3;
  }>>([]);

  // Initialize particles
  if (particles.current.length === 0) {
    for (let i = 0; i < count; i++) {
      const geometry = new THREE.SphereGeometry(0.05, 8, 6);
      const material = new THREE.MeshBasicMaterial({ color });
      const mesh = new THREE.Mesh(geometry, material);
      
      // Random initial velocity
      const velocity = new THREE.Vector3(
        (Math.random() - 0.5) * 4,
        Math.random() * 3 + 1,
        (Math.random() - 0.5) * 4
      );
      
      const initialPosition = new THREE.Vector3(...position);
      mesh.position.copy(initialPosition);
      
      particles.current.push({
        mesh,
        velocity,
        initialPosition: initialPosition.clone()
      });
    }
  }

  useFrame(() => {
    const elapsed = Date.now() - startTime.current;
    const progress = elapsed / duration;

    if (progress >= 1) {
      onComplete?.();
      return;
    }

    particles.current.forEach((particle) => {
      // Update position based on velocity and gravity
      particle.velocity.y -= 0.02; // gravity
      particle.mesh.position.add(particle.velocity.clone().multiplyScalar(0.02));
      
      // Fade out over time
      const material = particle.mesh.material as THREE.MeshBasicMaterial;
      material.opacity = 1 - progress;
      material.transparent = true;
    });
  });

  return (
    <group ref={groupRef} position={position}>
      {particles.current.map((particle, index) => (
        <primitive key={index} object={particle.mesh} />
      ))}
    </group>
  );
}
