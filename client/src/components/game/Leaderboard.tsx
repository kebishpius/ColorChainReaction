import { useQuery } from "@tanstack/react-query";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Trophy, Crown, Medal, Award, X } from "lucide-react";

interface LeaderboardScore {
  id: number;
  playerName: string;
  score: number;
  level: number;
  timestamp: number;
}

interface LeaderboardProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Leaderboard({ isOpen, onClose }: LeaderboardProps) {
  const { data: scores = [], isLoading } = useQuery<LeaderboardScore[]>({
    queryKey: ["leaderboard"],
    queryFn: async () => {
      const response = await fetch("/api/scores");
      if (!response.ok) throw new Error("Failed to fetch scores");
      return response.json();
    },
    enabled: isOpen,
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown className="text-yellow-400" size={20} />;
      case 2: return <Trophy className="text-gray-300" size={20} />;
      case 3: return <Medal className="text-amber-600" size={20} />;
      default: return <Award className="text-blue-400" size={16} />;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1: return "text-yellow-400 bg-yellow-400/10";
      case 2: return "text-gray-300 bg-gray-300/10";
      case 3: return "text-amber-600 bg-amber-600/10";
      default: return "text-blue-400 bg-blue-400/5";
    }
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString();
  };

  if (!isOpen) return null;

  return (
    <div 
      className="absolute inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-30"
      onClick={onClose}
    >
      <Card 
        className="bg-black/95 text-white border-gray-600 p-6 w-full max-w-md max-h-[80vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-yellow-400 flex items-center gap-2">
            <Trophy size={24} />
            Leaderboard
          </h2>
          <Button
            variant="outline"
            size="sm"
            onClick={onClose}
            className="bg-transparent border-gray-600 text-white hover:bg-gray-800"
          >
            <X size={16} />
          </Button>
        </div>

        {isLoading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-400 mx-auto"></div>
            <p className="text-gray-400 mt-2">Loading scores...</p>
          </div>
        ) : scores.length === 0 ? (
          <div className="text-center py-8">
            <Trophy className="mx-auto text-gray-600 mb-4" size={48} />
            <p className="text-gray-400">No scores recorded yet!</p>
            <p className="text-sm text-gray-500 mt-2">Be the first to set a high score!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {scores.map((score, index) => {
              const rank = index + 1;
              return (
                <div
                  key={score.id}
                  className={`flex items-center gap-3 p-3 rounded-lg border ${getRankColor(rank)} border-gray-600/50`}
                >
                  <div className="flex items-center justify-center w-8">
                    {getRankIcon(rank)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold text-white truncate">
                          {score.playerName}
                        </p>
                        <p className="text-xs text-gray-400">
                          Level {score.level} • {formatDate(score.timestamp)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-yellow-400">
                          {score.score.toLocaleString()}
                        </p>
                        <p className="text-xs text-gray-500">
                          #{rank}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-6 pt-4 border-t border-gray-600">
          <div className="text-center">
            <p className="text-xs text-gray-500">
              Scores refresh automatically
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}