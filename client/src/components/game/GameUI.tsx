import { useState } from "react";
import { useChainReaction } from "../../lib/stores/useChainReaction";
import { useGame } from "../../lib/stores/useGame";
import { useAudio } from "../../lib/stores/useAudio";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Volume2, VolumeX, Play, RotateCcw, Users } from "lucide-react";
import { Leaderboard } from "./Leaderboard";

export function GameUI() {
  const { score, level } = useChainReaction();
  const { phase, start, restart } = useGame();
  const { isMuted, toggleMute } = useAudio();
  const [showLeaderboard, setShowLeaderboard] = useState(false);

  const handleStartGame = () => {
    if (phase === "ready") {
      start();
    }
  };

  const handleRestartGame = () => {
    restart();
    window.location.reload(); // Simple restart for now
  };

  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Top UI Bar */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-start pointer-events-auto z-10">
        {/* Score Panel */}
        <Card className="bg-black/80 text-white border-gray-600 p-4 min-w-[200px]">
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Score:</span>
              <span className="text-xl font-bold text-yellow-400">{score.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Level:</span>
              <span className="text-lg font-semibold text-blue-400">{level}</span>
            </div>
          </div>
        </Card>

        {/* Control Panel */}
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={toggleMute}
            className="bg-black/80 text-white border-gray-600 hover:bg-gray-800"
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={handleRestartGame}
            className="bg-black/80 text-white border-gray-600 hover:bg-gray-800"
          >
            <RotateCcw size={16} />
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowLeaderboard(true)}
            className="bg-black/80 text-white border-gray-600 hover:bg-gray-800"
          >
            <Users size={16} />
          </Button>
        </div>
      </div>

      {/* Start Game Prompt */}
      {phase === "ready" && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-auto">
          <Card className="bg-black/90 text-white border-gray-600 p-8 text-center max-w-md">
            <h1 className="text-3xl font-bold mb-4 text-yellow-400">Color Chain Reaction</h1>
            <p className="text-gray-300 mb-6 text-sm leading-relaxed">
              Click on colored squares to start chain reactions! Clear connected squares of the same color.
              New rows rise from the bottom - don't let them reach the top!
            </p>
            <Button
              onClick={handleStartGame}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg"
            >
              <Play className="mr-2" size={20} />
              Start Game
            </Button>
          </Card>
        </div>
      )}

      {/* Game Instructions */}
      {phase === "playing" && (
        <div className="absolute bottom-4 left-4 right-4 flex justify-center pointer-events-none">
          <Card className="bg-black/70 text-white border-gray-600 p-3 text-center">
            <p className="text-sm text-gray-300">
              Click connected squares of the same color to clear them! Larger chains = more points!
            </p>
          </Card>
        </div>
      )}

      {/* Leaderboard Modal */}
      <Leaderboard
        isOpen={showLeaderboard}
        onClose={() => setShowLeaderboard(false)}
      />
    </div>
  );
}
