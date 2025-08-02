import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { User } from "lucide-react";

interface PlayerNameInputProps {
  isOpen: boolean;
  onSubmit: (name: string) => void;
  onClose: () => void;
}

export function PlayerNameInput({ isOpen, onSubmit, onClose }: PlayerNameInputProps) {
  const [playerName, setPlayerName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = playerName.trim();
    
    if (!trimmedName) {
      setError("Please enter your name");
      return;
    }
    
    if (trimmedName.length < 2) {
      setError("Name must be at least 2 characters");
      return;
    }
    
    if (trimmedName.length > 20) {
      setError("Name must be 20 characters or less");
      return;
    }
    
    onSubmit(trimmedName);
  };

  const handleSkip = () => {
    onSubmit("Anonymous Player");
  };

  if (!isOpen) return null;

  return (
    <div 
      className="absolute inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-30"
      onClick={onClose}
    >
      <Card 
        className="bg-black/95 text-white border-gray-600 p-6 w-full max-w-sm"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-center mb-6">
          <User className="mx-auto text-yellow-400 mb-4" size={48} />
          <h2 className="text-2xl font-bold text-yellow-400 mb-2">Game Over!</h2>
          <p className="text-gray-300 text-sm">Save your score to the leaderboard</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="playerName" className="block text-sm font-medium text-gray-300 mb-2">
              Your Name
            </label>
            <Input
              id="playerName"
              type="text"
              value={playerName}
              onChange={(e) => {
                setPlayerName(e.target.value);
                setError("");
              }}
              placeholder="Enter your name..."
              className="bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-yellow-400"
              maxLength={20}
              autoFocus
            />
            {error && (
              <p className="text-red-400 text-xs mt-1">{error}</p>
            )}
          </div>

          <div className="flex gap-2">
            <Button
              type="submit"
              className="flex-1 bg-yellow-600 hover:bg-yellow-700 text-white"
              disabled={!playerName.trim()}
            >
              Save Score
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleSkip}
              className="bg-transparent border-gray-600 text-gray-300 hover:bg-gray-800"
            >
              Skip
            </Button>
          </div>
        </form>

        <div className="mt-4 text-center">
          <button
            onClick={onClose}
            className="text-xs text-gray-500 hover:text-gray-400 underline"
          >
            Close without saving
          </button>
        </div>
      </Card>
    </div>
  );
}