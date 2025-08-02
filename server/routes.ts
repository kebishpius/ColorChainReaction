import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";

const saveScoreSchema = z.object({
  playerName: z.string().min(1).max(20),
  score: z.number().min(0),
  level: z.number().min(1),
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Get leaderboard scores
  app.get("/api/scores", async (req, res) => {
    try {
      const scores = await storage.getTopScores();
      res.json(scores);
    } catch (error) {
      console.error("Error fetching scores:", error);
      res.status(500).json({ error: "Failed to fetch scores" });
    }
  });

  // Save a new score
  app.post("/api/scores", async (req, res) => {
    try {
      const { playerName, score, level } = saveScoreSchema.parse(req.body);
      
      const newScore = await storage.insertScore({
        playerId: `player-${Date.now()}-${Math.random()}`,
        playerName,
        score,
        level,
        timestamp: Date.now(),
      });
      
      res.json(newScore);
    } catch (error) {
      console.error("Error saving score:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid score data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to save score" });
      }
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
