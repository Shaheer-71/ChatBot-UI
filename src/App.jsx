import { useState } from "react";
import Sidebar from "./components/layout/Sidebar";
import Topbar from "./components/layout/Topbar";
import MessageList from "./components/chat/MessageList";
import ChatInput from "./components/chat/ChatInput";
import useChat from "./hooks/useChat";
import useChats from "./hooks/useChats";
import { useAuth } from "./context/AuthContext"


export default function App() {
    const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 768);
    const [input, setInput] = useState("");
    const { user, token } = useAuth();

    // ── real chats from Supabase ─────────────────────────────
    const {
        chats,
        activeChat,
        loading: chatsLoading,
        addChat,
        removeChat,
        renameChat,
        selectChat,
    } = useChats();

    // ── messages for active chat ─────────────────────────────
    const { messages, isTyping, loading: messagesLoading, send, clear } = useChat(activeChat, token);
    // ── handlers ─────────────────────────────────────────────

    const handleSend = async () => {
        if (!input.trim()) return;

        // auto rename chat on first message
        const isFirstMessage = messages.length === 0;
        if (isFirstMessage && activeChat) {
            const title = input.trim().slice(0, 40);
            await renameChat(activeChat, title);
        }
        
        console.log("token in App:", token);        // ← add
        console.log("activeChat in App:", activeChat);

        send(input);
        setInput("");
    };

    const handleSuggestion = async (text) => {
        if (!activeChat) return;

        // auto rename on suggestion click
        const isFirstMessage = messages.length === 0;
        if (isFirstMessage) {
            await renameChat(activeChat, text.slice(0, 40));
        }

        send(text);
    };

    const handleNewChat = async () => {
        await addChat();
        clear();
        if (window.innerWidth < 768) setSidebarOpen(false);
    };

    const handleSelectChat = (id) => {
        selectChat(id);
        clear();
        if (window.innerWidth < 768) setSidebarOpen(false);
    };

    const handleDeleteChat = async (e, id) => {
        await removeChat(e, id);
        clear();
    };

    const handleClearChat = () => clear();

    const activeTitle = chats.find(c => c.id === activeChat)?.title || "New conversation";

    // ── loading state ─────────────────────────────────────────
    if (chatsLoading) {
        return (
            <div className="w-full h-full bg-[#07090d] flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-8 h-8 border-2 border-blue-500/30 border-t-blue-500 rounded-full spin" />
                    <p className="text-[13px] text-white/30">Loading your chats...</p>
                </div>
            </div>
        );
    }

    // ── render ────────────────────────────────────────────────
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
                    isTyping={isTyping || messagesLoading}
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
