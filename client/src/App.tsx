import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useState } from "react";
import "@fontsource/inter";
import { GameGrid } from "./components/game/GameGrid";
import { GameUI } from "./components/game/GameUI";
import { GameOverScreen } from "./components/game/GameOverScreen";
import { SoundManager } from "./components/game/SoundManager";
import { useGame } from "./lib/stores/useGame";

// Main App component
function App() {
  const { phase } = useGame();
  const [showCanvas, setShowCanvas] = useState(false);

  // Show the canvas once everything is loaded
  useEffect(() => {
    setShowCanvas(true);
  }, []);

  if (!showCanvas) {
    return (
      <div style={{ 
        width: '100vw', 
        height: '100vh', 
        background: '#000', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        color: '#fff',
        fontSize: '24px'
      }}>
        Loading...
      </div>
    );
  }

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden', background: '#000' }}>
      <Canvas
        shadows
        camera={{
          position: [0, 8, 12],
          fov: 50,
          near: 0.1,
          far: 1000
        }}
        gl={{
          antialias: true,
          powerPreference: "default"
        }}
      >
        <color attach="background" args={["#1a1a2e"]} />

        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={1}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <pointLight position={[0, 5, 0]} intensity={0.5} />

        <Suspense fallback={null}>
          <GameGrid />
        </Suspense>
      </Canvas>

      {/* UI Overlay */}
      <GameUI />
      
      {/* Game Over Screen */}
      {phase === "ended" && <GameOverScreen />}
      
      {/* Sound Manager */}
      <SoundManager />
    </div>
  );
}

export default App;
