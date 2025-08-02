import { useState } from "react";
import { useChainReaction } from "../../lib/stores/useChainReaction";
import { useGame } from "../../lib/stores/useGame";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { RotateCcw, Trophy, Users } from "lucide-react";
import { PlayerNameInput } from "./PlayerNameInput";
import { Leaderboard } from "./Leaderboard";

export function GameOverScreen() {
  const { score, level } = useChainReaction();
  const { restart } = useGame();
  const [showNameInput, setShowNameInput] = useState(true);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [scoreSaved, setScoreSaved] = useState(false);

  const handleRestart = () => {
    restart();
    window.location.reload(); // Simple restart for now
  };

  const handleSaveScore = async (playerName: string) => {
    try {
      await fetch("/api/scores", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          playerName,
          score,
          level,
        }),
      });
      setScoreSaved(true);
      setShowNameInput(false);
      setShowLeaderboard(true);
    } catch (error) {
      console.error("Failed to save score:", error);
      setShowNameInput(false);
    }
  };

  const handleSkipSave = () => {
    setShowNameInput(false);
    setScoreSaved(false);
  };

  const getScoreRating = (score: number) => {
    if (score >= 5000) return { text: "Legendary!", color: "text-purple-400" };
    if (score >= 3000) return { text: "Excellent!", color: "text-yellow-400" };
    if (score >= 2000) return { text: "Great!", color: "text-blue-400" };
    if (score >= 1000) return { text: "Good!", color: "text-green-400" };
    return { text: "Keep trying!", color: "text-gray-400" };
  };

  const rating = getScoreRating(score);

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-20">
      <Card className="bg-black/90 text-white border-gray-600 p-8 text-center max-w-md">
        <div className="mb-6">
          <Trophy className="mx-auto mb-4 text-yellow-400" size={48} />
          <h1 className="text-3xl font-bold mb-2 text-red-400">Game Over!</h1>
          <p className="text-gray-300 text-sm">The squares reached the top!</p>
        </div>

        <div className="space-y-4 mb-6">
          <div className="bg-gray-800/50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-yellow-400 mb-1">
              {score.toLocaleString()}
            </div>
            <div className="text-sm text-gray-400">Final Score</div>
          </div>

          <div className="flex justify-between text-sm">
            <div>
              <div className="text-blue-400 font-semibold">Level {level}</div>
              <div className="text-gray-400">Reached</div>
            </div>
            <div className="text-right">
              <div className={`font-semibold ${rating.color}`}>{rating.text}</div>
              <div className="text-gray-400">Rating</div>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            onClick={handleRestart}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg"
          >
            <RotateCcw className="mr-2" size={20} />
            Play Again
          </Button>
          
          <Button
            onClick={() => setShowLeaderboard(true)}
            variant="outline"
            className="bg-transparent border-gray-600 text-white hover:bg-gray-800 px-4"
          >
            <Users size={20} />
          </Button>
        </div>

        <div className="mt-4 text-xs text-gray-500">
          {scoreSaved ? (
            "Score saved! Check the leaderboard to see your ranking."
          ) : (
            "Tip: Look for larger chain reactions to score more points!"
          )}
        </div>
      </Card>

      {/* Player Name Input Modal */}
      <PlayerNameInput
        isOpen={showNameInput}
        onSubmit={handleSaveScore}
        onClose={handleSkipSave}
      />

      {/* Leaderboard Modal */}
      <Leaderboard
        isOpen={showLeaderboard}
        onClose={() => setShowLeaderboard(false)}
      />
    </div>
  );
}
