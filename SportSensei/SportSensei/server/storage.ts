import { type User, type InsertUser, type Score, type InsertScore } from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createScore(score: InsertScore): Promise<Score>;
  getScoresByGame(gameId: string, category: string, disabilityType?: string): Promise<(Score & { user: User })[]>;
  getUserScores(userId: string): Promise<Score[]>;
}

import { users, scores } from "@shared/schema";
import { db } from "./db";
import { eq, and, desc } from "drizzle-orm";

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async createScore(insertScore: InsertScore): Promise<Score> {
    const [score] = await db
      .insert(scores)
      .values(insertScore)
      .returning();
    return score;
  }

  async getScoresByGame(gameId: string, category: string, disabilityType?: string): Promise<(Score & { user: User })[]> {
    const query = db
      .select({
        id: scores.id,
        userId: scores.userId,
        gameId: scores.gameId,
        overallScore: scores.overallScore,
        formScore: scores.formScore,
        powerScore: scores.powerScore,
        positionScore: scores.positionScore,
        videoFileName: scores.videoFileName,
        feedbackText: scores.feedbackText,
        createdAt: scores.createdAt,
        user: users,
      })
      .from(scores)
      .innerJoin(users, eq(scores.userId, users.id))
      .where(
        and(
          eq(scores.gameId, gameId),
          eq(users.category, category),
          disabilityType ? eq(users.disabilityType, disabilityType) : undefined
        )
      )
      .orderBy(desc(scores.overallScore));

    return await query;
  }

  async getUserScores(userId: string): Promise<Score[]> {
    return await db
      .select()
      .from(scores)
      .where(eq(scores.userId, userId))
      .orderBy(desc(scores.createdAt));
  }
}

export const storage = new DatabaseStorage();
