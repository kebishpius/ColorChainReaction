import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface GameSquareProps {
  position: [number, number, number];
  color: string;
  onClick: () => void;
  isClearing?: boolean;
}

const colorMap: Record<string, string> = {
  red: "#ff4444",
  blue: "#4444ff", 
  green: "#44ff44",
  yellow: "#ffff44",
  purple: "#ff44ff",
  orange: "#ff8844"
};

export function GameSquare({ position, color, onClick, isClearing = false }: GameSquareProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const [scale, setScale] = useState(1);

  // Animation for hover and clearing effects
  useFrame((state) => {
    if (!meshRef.current) return;

    // Hover animation
    const targetScale = hovered ? 1.1 : 1;
    setScale(THREE.MathUtils.lerp(scale, targetScale, 0.1));
    
    meshRef.current.scale.setScalar(scale);

    // Subtle rotation animation
    meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 2) * 0.1;
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 1.5) * 0.05;
  });

  const handleClick = (event: THREE.Event) => {
    event.stopPropagation();
    if (!isClearing) {
      onClick();
    }
  };

  const handlePointerOver = () => {
    if (!isClearing) {
      setHovered(true);
      document.body.style.cursor = 'pointer';
    }
  };

  const handlePointerOut = () => {
    setHovered(false);
    document.body.style.cursor = 'default';
  };

  const squareColor = colorMap[color] || color;

  return (
    <mesh
      ref={meshRef}
      position={position}
      onClick={handleClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[0.9, 0.9, 0.2]} />
      <meshStandardMaterial 
        color={squareColor}
        metalness={0.1}
        roughness={0.3}
        emissive={hovered ? new THREE.Color(squareColor).multiplyScalar(0.2) : new THREE.Color(0x000000)}
      />
      
      {/* Inner glow effect */}
      <mesh scale={0.8}>
        <boxGeometry args={[0.9, 0.9, 0.1]} />
        <meshStandardMaterial 
          color={squareColor}
          transparent
          opacity={0.6}
          emissive={new THREE.Color(squareColor).multiplyScalar(0.3)}
        />
      </mesh>
    </mesh>
  );
}
