import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Although this is a client-side simulation, we define the schema here for type sharing
// and potential future backend integration.

export const conversations = pgTable("conversations", {
  id: serial("id").primaryKey(),
  contactName: text("contact_name").notNull(),
  contactPhone: text("contact_phone"),
  lastMessagePreview: text("last_message_preview"),
  lastMessageTime: timestamp("last_message_time"),
  unreadCount: integer("unread_count").default(0),
});

export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  conversationId: integer("conversation_id").notNull(),
  from: text("from").notNull(), // "me" | "them"
  text: text("text").notNull(),
  status: text("status").notNull(), // "sent" | "delivered" | "read"
  timestamp: timestamp("timestamp").defaultNow(),
});

// Zod schemas for the client-side state
export const messageSchema = z.object({
  id: z.string().or(z.number()),
  from: z.enum(["me", "them"]),
  text: z.string(),
  ts: z.date().or(z.string()), // Timestamp
  status: z.enum(["sent", "delivered", "read"]),
});

export const contactSchema = z.object({
  id: z.string().or(z.number()),
  name: z.string(),
  phone: z.string().optional(),
  avatarColor: z.string().optional(),
});

export const conversationSchema = z.object({
  id: z.string().or(z.number()),
  contact: contactSchema,
  messages: z.array(messageSchema),
  unread: z.number().default(0),
});

export type Message = z.infer<typeof messageSchema>;
export type Contact = z.infer<typeof contactSchema>;
export type Conversation = z.infer<typeof conversationSchema>;

// Dump format for import
export const importDumpSchema = z.object({
  conversations: z.array(z.object({
    contact: z.object({
      name: z.string(),
      phone: z.string().optional(),
    }),
    messages: z.array(z.object({
      from: z.enum(["me", "them"]),
      text: z.string(),
      ts: z.union([z.number(), z.string(), z.date()]),
      status: z.enum(["sent", "delivered", "read"]),
    })),
  })),
});

export type ConversationDump = z.infer<typeof importDumpSchema>;
