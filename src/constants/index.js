export const INITIAL_CHATS = [
    { id: 1, title: "Sour service requirements", date: "Today" },
    { id: 2, title: "SAES-L-110 overview", date: "Today" },
    { id: 3, title: "Bolt torquing methods", date: "Yesterday" },
    { id: 4, title: "Dry lay-up procedure", date: "Yesterday" },
    { id: 5, title: "Pipe fitting specs", date: "Earlier" },
];


export const CHAT_GROUPS = ["Today", "Yesterday", "Earlier"];


export const MAX_HISTORY  = 10;
export const API_URL      = "http://localhost:8000";

export const SUGGESTIONS = [
  { label: "Root gap in fitup",       q: "What is the root gap allowed in fitup?" },
  { label: "Bolt torquing standards", q: "Explain bolt torquing standards" },
  { label: "SAES-L-110 pipe joints",  q: "What does SAES-L-110 say about pipe joints?" },
  { label: "Flange selection",        q: "Flange selection criteria per ASME B16.5" },
];

export const PROFILE = {
  stats: [
    { label: "Chats",   value: "24"  },
    { label: "Docs",    value: "12"  },
    { label: "Queries", value: "186" },
  ],
  menu: [
    { icon: "⚙️", label: "Settings"       },
    { icon: "📄", label: "My Documents"   },
    { icon: "🔑", label: "API Keys"       },
    { icon: "💡", label: "Help & Support" },
  ],
};