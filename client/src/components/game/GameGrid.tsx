import { useFrame } from "@react-three/fiber";
import { useRef, useState, useEffect, useCallback } from "react";
import * as THREE from "three";
import { GameSquare } from "./GameSquare";
import { useChainReaction } from "../../lib/stores/useChainReaction";
import { useGame } from "../../lib/stores/useGame";
import { useAudio } from "../../lib/stores/useAudio";
import { 
  createInitialGrid, 
  findConnectedSquares, 
  applyGravity, 
  addNewRow,
  getRandomColor 
} from "../../lib/gameLogic";

const GRID_SIZE = 6;
const SQUARE_SIZE = 1;
const SQUARE_GAP = 0.1;
const RISE_SPEED = 0.3; // squares per second
const INITIAL_DELAY = 5000; // 5 seconds before first new row

export function GameGrid() {
  const meshRef = useRef<THREE.Group>(null);
  const [grid, setGrid] = useState(() => createInitialGrid(GRID_SIZE));
  const [gameStarted, setGameStarted] = useState(false);
  const [lastRiseTime, setLastRiseTime] = useState(0);
  const [nextRiseTime, setNextRiseTime] = useState(INITIAL_DELAY);
  
  const { 
    isClearing, 
    setClearing, 
    score, 
    setScore, 
    addScore,
    level,
    setLevel 
  } = useChainReaction();
  
  const { phase, start, end } = useGame();
  const { playHit, playSuccess } = useAudio();

  // Initialize game timing when phase changes to playing
  useEffect(() => {
    if (phase === "playing" && !gameStarted) {
      console.log(`🎮 Game phase changed to playing - initializing timing! First new row in ${INITIAL_DELAY / 1000}s`);
      setGameStarted(true);
      const now = Date.now();
      setLastRiseTime(now);
      setNextRiseTime(INITIAL_DELAY);
    } else if (phase === "ready" && gameStarted) {
      // Reset when going back to ready
      setGameStarted(false);
      setLastRiseTime(0);
      setNextRiseTime(INITIAL_DELAY);
    }
  }, [phase, gameStarted]);

  // Start game on first interaction (legacy - now handled by useEffect above)
  const startGame = useCallback(() => {
    if (phase === "ready") {
      console.log("Starting game via UI button");
      start();
    }
  }, [phase, start]);

  // Handle square click
  const handleSquareClick = useCallback((row: number, col: number) => {
    if (isClearing) return;
    
    const clickedSquare = grid[row]?.[col];
    if (!clickedSquare) return;

    // Start game on first click if not started
    if (phase === "ready") {
      console.log("First click detected - starting game!");
      startGame();
      return; // Return early to allow game to start
    }
    
    // Only process clicks if game is playing
    if (phase !== "playing") {
      console.log("Click ignored - game not in playing phase:", phase);
      return;
    }

    const connectedSquares = findConnectedSquares(grid, row, col, clickedSquare.color);
    
    if (connectedSquares.length <= 1) {
      // No chain reaction possible
      playHit();
      return;
    }

    console.log(`Chain reaction! Clearing ${connectedSquares.length} squares`);
    
    setClearing(true);
    playSuccess();

    // Calculate score based on chain size
    const chainScore = connectedSquares.length * 10 * (connectedSquares.length > 4 ? 2 : 1);
    addScore(chainScore);

    // Clear connected squares
    setGrid(prevGrid => {
      const newGrid = prevGrid.map(row => [...row]);
      connectedSquares.forEach(([r, c]) => {
        newGrid[r][c] = null;
      });
      return newGrid;
    });

    // Apply gravity after a short delay using requestAnimationFrame instead of setTimeout
    const timeoutId = setTimeout(() => {
      setGrid(prevGrid => applyGravity(prevGrid));
      setClearing(false);
      
      // Check for power-ups (large combos)
      if (connectedSquares.length >= 8) {
        console.log("Power-up triggered! Row clear!");
        // TODO: Implement power-up effects
      }
    }, 300);

  }, [grid, isClearing, phase, startGame, playHit, playSuccess, setClearing, addScore]);

  // Game loop for rising rows
  useFrame(() => {
    // Only run timing logic if game is properly started and playing
    if (phase !== "playing" || !gameStarted) {
      // Debug when not running
      if (phase === "playing" && !gameStarted) {
        console.log("⚠️ Game is playing but gameStarted is false!");
      }
      return;
    }

    const currentTime = Date.now();
    const elapsedSinceStart = currentTime - lastRiseTime;

    // Debug logging every few seconds
    if (Math.floor(elapsedSinceStart / 1000) !== Math.floor((elapsedSinceStart - 16) / 1000)) {
      console.log(`Time check: ${Math.floor(elapsedSinceStart / 1000)}s elapsed, need ${Math.floor(nextRiseTime / 1000)}s`);
    }

    if (elapsedSinceStart >= nextRiseTime) {
      console.log(`🚀 Adding new row from bottom! Elapsed: ${Math.floor(elapsedSinceStart / 1000)}s, Required: ${Math.floor(nextRiseTime / 1000)}s`);
      
      setGrid(prevGrid => {
        const newGrid = addNewRow(prevGrid, GRID_SIZE);
        console.log("Grid after adding row - Bottom row colors:", newGrid[GRID_SIZE - 1].map(sq => sq?.color || 'empty'));
        
        // Check if game is over (top row has squares)
        const topRowHasSquares = newGrid[0].some(square => square !== null);
        if (topRowHasSquares) {
          console.log("Game Over! Squares reached the top");
          end();
          return newGrid;
        }
        
        return newGrid;
      });

      setLastRiseTime(currentTime);
      // Increase difficulty by reducing time between new rows
      const newLevel = Math.floor(score / 500) + 1;
      const newInterval = Math.max(3000, 6000 - (newLevel * 300));
      setNextRiseTime(newInterval);
      setLevel(newLevel);
      console.log(`⏰ Next row in ${Math.floor(newInterval / 1000)}s, Level: ${newLevel}, Score: ${score}`);
    }
  });

  // Position calculation for squares
  const getSquarePosition = useCallback((row: number, col: number): [number, number, number] => {
    const totalWidth = GRID_SIZE * SQUARE_SIZE + (GRID_SIZE - 1) * SQUARE_GAP;
    const totalHeight = GRID_SIZE * SQUARE_SIZE + (GRID_SIZE - 1) * SQUARE_GAP;
    
    const x = (col * (SQUARE_SIZE + SQUARE_GAP)) - totalWidth / 2 + SQUARE_SIZE / 2;
    const y = (row * (SQUARE_SIZE + SQUARE_GAP)) - totalHeight / 2 + SQUARE_SIZE / 2;
    const z = 0;
    
    return [x, y, z];
  }, []);

  return (
    <group ref={meshRef} rotation={[0, 0, 0]}>
      {/* Ground plane */}
      <mesh position={[0, -4, -1]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#2a2a3a" />
      </mesh>

      {/* Grid background with visible lines */}
      <mesh position={[0, 0, -0.5]}>
        <planeGeometry args={[8, 8]} />
        <meshStandardMaterial color="#16213e" transparent opacity={0.3} />
      </mesh>
      
      {/* Grid lines */}
      {Array.from({ length: GRID_SIZE + 1 }, (_, i) => {
        const offset = (i * (SQUARE_SIZE + SQUARE_GAP)) - (GRID_SIZE * (SQUARE_SIZE + SQUARE_GAP)) / 2;
        return (
          <group key={`grid-lines-${i}`}>
            {/* Vertical lines */}
            <mesh position={[offset, 0, -0.4]}>
              <planeGeometry args={[0.02, 8]} />
              <meshStandardMaterial color="#333366" transparent opacity={0.5} />
            </mesh>
            {/* Horizontal lines */}
            <mesh position={[0, offset, -0.4]}>
              <planeGeometry args={[8, 0.02]} />
              <meshStandardMaterial color="#333366" transparent opacity={0.5} />
            </mesh>
          </group>
        );
      })}

      {/* Render grid squares */}
      {grid.map((row, rowIndex) =>
        row.map((square, colIndex) => {
          if (!square) return null;
          
          const position = getSquarePosition(rowIndex, colIndex);
          
          return (
            <GameSquare
              key={`${rowIndex}-${colIndex}`}
              position={position}
              color={square.color}
              onClick={() => handleSquareClick(rowIndex, colIndex)}
              isClearing={isClearing}
            />
          );
        })
      )}

      {/* Start game prompt */}
      {phase === "ready" && (
        <group position={[0, 0, 2]}>
          <mesh>
            <planeGeometry args={[6, 2]} />
            <meshStandardMaterial color="#000" transparent opacity={0.8} />
          </mesh>
        </group>
      )}
    </group>
  );
}
