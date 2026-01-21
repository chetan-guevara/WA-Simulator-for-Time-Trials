import { Conversation, Message } from "@shared/schema";

const now = new Date();
const minusMinutes = (mins: number) => new Date(now.getTime() - mins * 60 * 1000);

export const initialConversations: Conversation[] = [
  {
    id: 1,
    contact: {
      id: "c1",
      name: "Sarah Chen",
      phone: "+1 (555) 123-4567",
      avatarColor: "bg-blue-500",
    },
    unread: 2,
    messages: [
      { id: "m1", from: "them", text: "Hey! Did you get the project files?", ts: minusMinutes(120), status: "read" },
      { id: "m2", from: "me", text: "Yes, reviewing them now. Looks solid.", ts: minusMinutes(115), status: "read" },
      { id: "m3", from: "them", text: "Great. Let me know if you need anything else.", ts: minusMinutes(60), status: "delivered" },
      { id: "m4", from: "them", text: "Oh, also, are we still on for lunch?", ts: minusMinutes(5), status: "delivered" },
    ],
  },
  {
    id: 2,
    contact: {
      id: "c2",
      name: "Product Team",
      phone: "",
      avatarColor: "bg-indigo-500",
    },
    unread: 0,
    messages: [
      { id: "m5", from: "me", text: "The new feature is ready for QA.", ts: minusMinutes(300), status: "read" },
      { id: "m6", from: "them", text: "Awesome work! I'll test it out this afternoon.", ts: minusMinutes(280), status: "read" },
      { id: "m7", from: "me", text: "Thanks!", ts: minusMinutes(279), status: "read" },
    ],
  },
  {
    id: 3,
    contact: {
      id: "c3",
      name: "Mom ❤️",
      phone: "+1 (555) 987-6543",
      avatarColor: "bg-pink-500",
    },
    unread: 0,
    messages: [
      { id: "m8", from: "them", text: "Call me when you're free sweetie.", ts: minusMinutes(1440), status: "read" },
      { id: "m9", from: "me", text: "Will do! Finishing up work soon.", ts: minusMinutes(1430), status: "read" },
    ],
  },
  {
    id: 4,
    contact: {
      id: "c4",
      name: "Alex Design",
      phone: "+1 (555) 555-5555",
      avatarColor: "bg-yellow-500",
    },
    unread: 0,
    messages: [
      { id: "m10", from: "them", text: "Can you send the SVG assets?", ts: minusMinutes(2000), status: "read" },
    ],
  },
];
