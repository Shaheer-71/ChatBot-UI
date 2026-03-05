export const INITIAL_CHATS = [
    { id: 1, title: "Sour service requirements", date: "Today" },
    { id: 2, title: "SAES-L-110 overview", date: "Today" },
    { id: 3, title: "Bolt torquing methods", date: "Yesterday" },
    { id: 4, title: "Dry lay-up procedure", date: "Yesterday" },
    { id: 5, title: "Pipe fitting specs", date: "Earlier" },
];

export const SUGGESTIONS = [
    { label: "Sour service requirements", q: "What are the special requirements for sour services?" },
    { label: "Dry lay-up procedure", q: "What is the process of dry lay-up?" },
    { label: "Bolting standards", q: "Which bolts and nuts are used in wet sour services?" },
    { label: "SAES-L-110 overview", q: "Can you summarize SAES-L-110 standards?" },
];

export const MAX_HISTORY = 10;
export const API_URL = "http://localhost:8000";

export const CHAT_GROUPS = ["Today", "Yesterday", "Earlier"];

export const PROFILE = {
  name:   "Shaheer Dev",
  email:  "shaheer@engineer.com",
  role:   "Engineer · Pro",
  avatar: "S",
  stats: [
    { label: "Chats",   value: "24"  },
    { label: "Docs",    value: "12"  },
    { label: "Queries", value: "186" },
  ],
  menu: [
    { icon: "⚙️", label: "Settings"     },
    { icon: "📄", label: "My Documents" },
    { icon: "🔑", label: "API Keys"     },
    { icon: "💡", label: "Help & Support"},
  ],
};