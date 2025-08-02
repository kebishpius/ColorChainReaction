import { users, scores, type User, type InsertUser, type Score, type InsertScore } from "@shared/schema";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  insertScore(score: InsertScore): Promise<Score>;
  getTopScores(limit?: number): Promise<Score[]>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private scores: Map<number, Score>;
  private currentUserId: number;
  private currentScoreId: number;

  constructor() {
    this.users = new Map();
    this.scores = new Map();
    this.currentUserId = 1;
    this.currentScoreId = 1;
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async insertScore(insertScore: InsertScore): Promise<Score> {
    const id = this.currentScoreId++;
    const score: Score = { ...insertScore, id };
    this.scores.set(id, score);
    return score;
  }

  async getTopScores(limit: number = 10): Promise<Score[]> {
    const allScores = Array.from(this.scores.values());
    return allScores
      .sort((a, b) => b.score - a.score) // Sort by score descending
      .slice(0, limit);
  }
}

export const storage = new MemStorage();
