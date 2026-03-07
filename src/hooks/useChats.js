import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import {
    getUserChats,
    createChat,
    deleteChat,
    updateChatTitle,
} from "../services/db";

export default function useChats() {
    const { user } = useAuth();
    const [chats, setChats] = useState([]);
    const [activeChat, setActiveChat] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) return;
        loadChats();
    }, [user]);

    const loadChats = async () => {
        try {
            setLoading(true);
            const data = await getUserChats(user.id);

            if (data.length > 0) {
                setChats(data);
                setActiveChat(data[0].id);
            } else {
                // no chats → auto create first one
                const newChat = await createChat(user.id, "New conversation");
                setChats([newChat]);
                setActiveChat(newChat.id);
            }
        } catch (err) {
            console.error("Failed to load chats:", err);
        } finally {
            setLoading(false);
        }
    };

    const addChat = async () => {
        try {
            const newChat = await createChat(user.id, "New conversation");
            setChats(prev => [newChat, ...prev]);
            setActiveChat(newChat.id);
            return newChat;
        } catch (err) {
            console.error("Failed to create chat:", err);
        }
    };

    const removeChat = async (e, chatId) => {
        e.stopPropagation();
        try {
            await deleteChat(chatId);
            const remaining = chats.filter(c => c.id !== chatId);
            setChats(remaining);

            if (activeChat === chatId) {
                if (remaining.length > 0) {
                    setActiveChat(remaining[0].id);
                } else {
                    // no chats left → create new one
                    const newChat = await createChat(user.id, "New conversation");
                    setChats([newChat]);
                    setActiveChat(newChat.id);
                }
            }
        } catch (err) {
            console.error("Failed to delete chat:", err);
        }
    };

    const renameChat = async (chatId, title) => {
        try {
            await updateChatTitle(chatId, title);
            setChats(prev =>
                prev.map(c => c.id === chatId ? { ...c, title } : c)
            );
        } catch (err) {
            console.error("Failed to rename chat:", err);
        }
    };

    const selectChat = (chatId) => {
        setActiveChat(chatId);
    };

    return {
        chats,
        activeChat,
        loading,
        addChat,
        removeChat,
        renameChat,
        selectChat,
        setActiveChat,
    };
}