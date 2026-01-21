import { Conversation } from "@shared/schema";

const avatarColors = [
  "bg-blue-500",
  "bg-indigo-500",
  "bg-pink-500",
  "bg-yellow-500",
  "bg-green-500",
  "bg-purple-500",
  "bg-red-500",
  "bg-teal-500",
  "bg-orange-500",
  "bg-cyan-500",
];

const getAvatarColor = (index: number) => avatarColors[index % avatarColors.length];

export const initialConversations: Conversation[] = [
  {
    id: 1,
    contact: {
      id: "c1",
      name: "Mark Adler",
      phone: "+12125554819",
      avatarColor: getAvatarColor(0),
    },
    unread: 1,
    messages: [
      { id: "m1", from: "them", text: "Hey Jen, are you still coming to dinner tonight or are you working late again?", ts: new Date(1738089000 * 1000), status: "delivered" },
    ],
  },
  {
    id: 2,
    contact: {
      id: "c2",
      name: "Jerome Adler (Hubby)",
      phone: "+6587234561",
      avatarColor: getAvatarColor(1),
    },
    unread: 1,
    messages: [
      { id: "m2", from: "them", text: "Hey, we got a call from Sasha's school and she's been having problems with that girl Lizzie. Let's make some time to talk to her tonight.", ts: new Date(1738078200 * 1000), status: "delivered" },
    ],
  },
  {
    id: 3,
    contact: {
      id: "c3",
      name: "David (Brother)",
      phone: "+6591827364",
      avatarColor: getAvatarColor(2),
    },
    unread: 1,
    messages: [
      { id: "m3", from: "them", text: "Did you get the invite for cousin Lisa's wedding? I need to know if you're coming so we can book the hotel together.", ts: new Date(1738069200 * 1000), status: "delivered" },
    ],
  },
  {
    id: 4,
    contact: {
      id: "c4",
      name: "Alex Morgan",
      phone: "+15035556642",
      avatarColor: getAvatarColor(3),
    },
    unread: 1,
    messages: [
      { id: "m4", from: "them", text: "Random question, but did you leave your jacket at my place? Found one that looks like yours.", ts: new Date(1738063800 * 1000), status: "delivered" },
    ],
  },
  {
    id: 5,
    contact: {
      id: "c5",
      name: "Michelle Teo",
      phone: "+6598827341",
      avatarColor: getAvatarColor(4),
    },
    unread: 1,
    messages: [
      { id: "m5", from: "them", text: "I need to talk to someone in the Finance department. I have an invoicing issue. Who do I reach out to?", ts: new Date(1738062000 * 1000), status: "delivered" },
    ],
  },
  {
    id: 6,
    contact: {
      id: "c6",
      name: "Elena Vasquez",
      phone: "+34622891045",
      avatarColor: getAvatarColor(5),
    },
    unread: 1,
    messages: [
      { id: "m6", from: "them", text: "Can you send me the marketing Managers Phone and Email? I can't find it. I think her name was May?", ts: new Date(1738055700 * 1000), status: "delivered" },
    ],
  },
  {
    id: 7,
    contact: {
      id: "c7",
      name: "Sofia Martinez",
      phone: "+34611482903",
      avatarColor: getAvatarColor(6),
    },
    unread: 1,
    messages: [
      { id: "m7", from: "them", text: "Where are you located and what time are you ope?", ts: new Date(1769713320 * 1000), status: "delivered" },
    ],
  },
  {
    id: 8,
    contact: {
      id: "c8",
      name: "Lucas Martin",
      phone: "+33612345678",
      avatarColor: getAvatarColor(7),
    },
    unread: 1,
    messages: [
      { id: "m8", from: "them", text: "Should I CC you on the invoice email to the Thompson account?", ts: new Date(1769640000 * 1000), status: "delivered" },
    ],
  },
  {
    id: 9,
    contact: {
      id: "c9",
      name: "David Park",
      phone: "+12025551234",
      avatarColor: getAvatarColor(8),
    },
    unread: 1,
    messages: [
      { id: "m9", from: "them", text: "Is it okay if I take Friday off next week?", ts: new Date(1769620000 * 1000), status: "delivered" },
    ],
  },
  {
    id: 10,
    contact: {
      id: "c10",
      name: "Sophie Williams",
      phone: "+447700112233",
      avatarColor: getAvatarColor(9),
    },
    unread: 1,
    messages: [
      { id: "m10", from: "them", text: "Can you confirm the zoom link for tomorrow's team meeting?", ts: new Date(1769610000 * 1000), status: "delivered" },
    ],
  },
  {
    id: 11,
    contact: {
      id: "c11",
      name: "Emily Foster",
      phone: "+447901882744",
      avatarColor: getAvatarColor(0),
    },
    unread: 1,
    messages: [
      { id: "m11", from: "them", text: "Hey, we've taken some time to go through your website and service pages in more detail, and we wanted to reach out properly rather than sending a quick one-liner. We're a company that's been operating for about two and a half years now, and up until this point we've handled most of our marketing internally. We've experimented with different approaches across social and paid ads, and while we've had some small wins, overall the results haven't been as consistent or scalable as we'd hoped, and it's starting to feel like we've hit a ceiling doing this on our own. After reviewing your offerings, the Growth Package really stood out to us and seems aligned with where we're at right now. We already have our brand messaging, core copy, and some existing ad creatives in place and are currently running ads, but we're not fully confident everything is structured in the best way or optimized properly. What we're really looking for is experienced guidance to tighten things up, improve performance, and help us build something more sustainable and predictable. We'd love to understand how quickly we could get started if we decided to move forward, as we're motivated to take action soon and have internal resources ready to support onboarding, provide access, and move quickly. It would also be helpful to know what the first few weeks typically look like once a client comes on, especially around setup, strategy, and early optimizations. If we were to make a decision today, when would you realistically be able to start working with us?", ts: new Date(1769533320 * 1000), status: "delivered" },
    ],
  },
  {
    id: 12,
    contact: {
      id: "c12",
      name: "Daniel Foster",
      phone: "+6588993344",
      avatarColor: getAvatarColor(1),
    },
    unread: 1,
    messages: [
      { id: "m12", from: "them", text: "Do we need a deposit before kickoff or is invoice okay?", ts: new Date(1769503740 * 1000), status: "delivered" },
    ],
  },
  {
    id: 13,
    contact: {
      id: "c13",
      name: "Natalie Wong",
      phone: "+6598113027",
      avatarColor: getAvatarColor(2),
    },
    unread: 1,
    messages: [
      { id: "m13", from: "them", text: "Can we move our call to tomorrow instead?", ts: new Date(1769446080 * 1000), status: "delivered" },
    ],
  },
  {
    id: 14,
    contact: {
      id: "c14",
      name: "Aisha Rahman",
      phone: "+447400663918",
      avatarColor: getAvatarColor(3),
    },
    unread: 1,
    messages: [
      { id: "m14", from: "them", text: "How often do you check in with clients?", ts: new Date(1769434740 * 1000), status: "delivered" },
    ],
  },
  {
    id: 15,
    contact: {
      id: "c15",
      name: "Robert Chen",
      phone: "+6596437812",
      avatarColor: getAvatarColor(4),
    },
    unread: 1,
    messages: [
      { id: "m15", from: "them", text: "Who will I be talking to day-to-day once we sign?", ts: new Date(1769425560 * 1000), status: "delivered" },
    ],
  },
  {
    id: 16,
    contact: {
      id: "c16",
      name: "Benjamin Lee",
      phone: "+6593345509",
      avatarColor: getAvatarColor(5),
    },
    unread: 1,
    messages: [
      { id: "m16", from: "them", text: "What do you actually need from us to get started?", ts: new Date(1769332440 * 1000), status: "delivered" },
    ],
  },
  {
    id: 17,
    contact: {
      id: "c17",
      name: "Rina Saputra",
      phone: "+6281377429183",
      avatarColor: getAvatarColor(6),
    },
    unread: 1,
    messages: [
      { id: "m17", from: "them", text: "Do you work with clients in Indonesia?", ts: new Date(1769248980 * 1000), status: "delivered" },
    ],
  },
  {
    id: 18,
    contact: {
      id: "c18",
      name: "James Carter",
      phone: "+61412889734",
      avatarColor: getAvatarColor(7),
    },
    unread: 1,
    messages: [
      { id: "m18", from: "them", text: "How fast could we realistically see results?", ts: new Date(1769184060 * 1000), status: "delivered" },
    ],
  },
  {
    id: 19,
    contact: {
      id: "c19",
      name: "Rachel Nguyen",
      phone: "+17145556194",
      avatarColor: getAvatarColor(8),
    },
    unread: 1,
    messages: [
      { id: "m19", from: "them", text: "How do I send you payment?", ts: new Date(1769167680 * 1000), status: "delivered" },
    ],
  },
  {
    id: 20,
    contact: {
      id: "c20",
      name: "Michael Thompson",
      phone: "+14155558032",
      avatarColor: getAvatarColor(9),
    },
    unread: 1,
    messages: [
      { id: "m20", from: "them", text: "Can you give me a rough idea of pricing before I book a call?", ts: new Date(1769006820 * 1000), status: "delivered" },
    ],
  },
  {
    id: 21,
    contact: {
      id: "c21",
      name: "Mei Ling Tan",
      phone: "+6591234567",
      avatarColor: getAvatarColor(0),
    },
    unread: 1,
    messages: [
      { id: "m21", from: "them", text: "Are we still okay taking on one more client this month?", ts: new Date(1768986840 * 1000), status: "delivered" },
    ],
  },
];
