import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

interface ChainReactionState {
  isClearing: boolean;
  score: number;
  level: number;
  
  // Actions
  setClearing: (clearing: boolean) => void;
  setScore: (score: number) => void;
  addScore: (points: number) => void;
  setLevel: (level: number) => void;
  reset: () => void;
}

export const useChainReaction = create<ChainReactionState>()(
  subscribeWithSelector((set, get) => ({
    isClearing: false,
    score: 0,
    level: 1,
    
    setClearing: (clearing) => set({ isClearing: clearing }),
    
    setScore: (score) => set({ score }),
    
    addScore: (points) => {
      const currentScore = get().score;
      set({ score: currentScore + points });
    },
    
    setLevel: (level) => set({ level }),
    
    reset: () => set({ 
      isClearing: false, 
      score: 0, 
      level: 1 
    })
  }))
);
