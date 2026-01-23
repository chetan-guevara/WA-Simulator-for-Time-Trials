import { type Conversation, type Message, type TimeTrial, type InsertTimeTrial, timeTrials } from "@shared/schema";
import { db } from "./db";
import { eq, gt, desc, isNotNull, sql } from "drizzle-orm";

export interface IStorage {
  getStatus(): Promise<{ status: string }>;
  // Time trial operations
  startTrial(visitorId: string): Promise<TimeTrial>;
  stopTrial(trialId: number, durationSeconds: number): Promise<TimeTrial | null>;
  getTrials(minDuration?: number): Promise<TimeTrial[]>;
  getOrCreateUserNumber(visitorId: string): Promise<number>;
}

export class DatabaseStorage implements IStorage {
  async getStatus(): Promise<{ status: string }> {
    return { status: "ok" };
  }

  async getOrCreateUserNumber(visitorId: string): Promise<number> {
    // Check if this visitor already has a user number
    const existing = await db
      .select({ userNumber: timeTrials.userNumber })
      .from(timeTrials)
      .where(eq(timeTrials.visitorId, visitorId))
      .limit(1);

    if (existing.length > 0) {
      return existing[0].userNumber;
    }

    // Get the highest user number and increment
    const maxResult = await db
      .select({ max: sql<number>`COALESCE(MAX(${timeTrials.userNumber}), 0)` })
      .from(timeTrials);

    return (maxResult[0]?.max || 0) + 1;
  }

  async startTrial(visitorId: string): Promise<TimeTrial> {
    const userNumber = await this.getOrCreateUserNumber(visitorId);
    
    const [trial] = await db
      .insert(timeTrials)
      .values({
        visitorId,
        userNumber,
        startedAt: new Date(),
      })
      .returning();

    return trial;
  }

  async stopTrial(trialId: number, durationSeconds: number): Promise<TimeTrial | null> {
    const [trial] = await db
      .update(timeTrials)
      .set({
        stoppedAt: new Date(),
        durationSeconds,
      })
      .where(eq(timeTrials.id, trialId))
      .returning();

    return trial || null;
  }

  async getTrials(minDuration: number = 30): Promise<TimeTrial[]> {
    return db
      .select()
      .from(timeTrials)
      .where(gt(timeTrials.durationSeconds, minDuration - 1))
      .orderBy(desc(timeTrials.startedAt));
  }
}

export const storage = new DatabaseStorage();
