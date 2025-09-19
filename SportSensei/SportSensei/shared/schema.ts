import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, decimal } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table - keeping existing ID type as varchar with UUID
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  category: varchar("category", { length: 20 }).notNull(), // "normal" or "disability"
  disabilityType: varchar("disability_type", { length: 20 }), // "leg", "hand", "blind" (nullable for normal users)
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Scores table
export const scores = pgTable("scores", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  gameId: varchar("game_id", { length: 50 }).notNull(),
  overallScore: decimal("overall_score", { precision: 3, scale: 1 }).notNull(),
  formScore: decimal("form_score", { precision: 3, scale: 1 }),
  powerScore: decimal("power_score", { precision: 3, scale: 1 }),
  positionScore: decimal("position_score", { precision: 3, scale: 1 }),
  videoFileName: text("video_file_name"),
  feedbackText: text("feedback_text"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  scores: many(scores),
}));

export const scoresRelations = relations(scores, ({ one }) => ({
  user: one(users, {
    fields: [scores.userId],
    references: [users.id],
  }),
}));

// Types
export type User = typeof users.$inferSelect;
export type Score = typeof scores.$inferSelect;

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertScoreSchema = createInsertSchema(scores).omit({
  id: true,
  createdAt: true,
});

// Insert types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type InsertScore = z.infer<typeof insertScoreSchema>;
