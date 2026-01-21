import { type Conversation, type Message } from "@shared/schema";

export interface IStorage {
  // Minimal interface since app is client-side only
  getStatus(): Promise<{ status: string }>;
}

export class MemStorage implements IStorage {
  async getStatus(): Promise<{ status: string }> {
    return { status: "ok" };
  }
}

export const storage = new MemStorage();
