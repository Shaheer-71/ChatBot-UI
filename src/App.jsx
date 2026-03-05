import { useState } from "react";
import Sidebar from "./components/layout/Sidebar";
import Topbar from "./components/layout/Topbar";
import MessageList from "./components/chat/MessageList";
import ChatInput from "./components/chat/ChatInput";
import useChat from "./hooks/useChat";
import { INITIAL_CHATS } from "./constants";

export default function App() {
    const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 768);
    const [chats, setChats] = useState(INITIAL_CHATS);
    const [activeChat, setActiveChat] = useState(1);
    const [input, setInput] = useState("");

    const { messages, isTyping, send, clear } = useChat();

    // ── handlers ────────────────────────────────────────────

    const handleSend = () => {
        if (!input.trim()) return;
        send(input);
        setInput("");
    };

    const handleSuggestion = text => {
        send(text);
    };

    const handleNewChat = () => {
        const id = Date.now();
        setChats(prev => [{ id, title: "New conversation", date: "Today" }, ...prev]);
        setActiveChat(id);
        clear();
        if (window.innerWidth < 768) setSidebarOpen(false);
    };

    const handleSelectChat = id => {
        setActiveChat(id);
        if (window.innerWidth < 768) setSidebarOpen(false);
    };

    const handleDeleteChat = (e, id) => {
        e.stopPropagation();
        setChats(prev => prev.filter(c => c.id !== id));
        if (activeChat === id) clear();
    };

    const handleClearChat = () => clear();

    const activeTitle = chats.find(c => c.id === activeChat)?.title || "New conversation";

    // ── render ───────────────────────────────────────────────

    return (
        <div className="flex w-full h-full bg-[#07090d] overflow-hidden">

            <Sidebar
                chats={chats}
                activeChat={activeChat}
                open={sidebarOpen}
                onNewChat={handleNewChat}
                onSelectChat={handleSelectChat}
                onDeleteChat={handleDeleteChat}
                onClearChat={handleClearChat}
                onClose={() => setSidebarOpen(false)}
            />

            <div className="flex flex-col flex-1 overflow-hidden min-w-0">

                <Topbar
                    title={activeTitle}
                    onToggleSidebar={() => setSidebarOpen(p => !p)}
                    onClearChat={handleClearChat}
                />

                <MessageList
                    messages={messages}
                    isTyping={isTyping}
                    onSuggestion={handleSuggestion}
                />

                <ChatInput
                    input={input}
                    setInput={setInput}
                    onSend={handleSend}
                    isTyping={isTyping}
                />

            </div>
        </div>
    );
}