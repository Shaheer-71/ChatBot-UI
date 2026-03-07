import { useState, useEffect } from "react";
import { sendMessage, fetchMessages } from "../services/api";
import { MAX_HISTORY } from "../constants";

export default function useChat(chatId, token) {  // ← add token param
    const [messages, setMessages] = useState([]);
    const [history, setHistory] = useState([]);
    const [isTyping, setIsTyping] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!chatId || !token) {  // ← wait for both
            setMessages([]);
            setHistory([]);
            return;
        }
        loadMessages();
    }, [chatId, token]);  // ← re-run when token arrives

    const loadMessages = async () => {
        try {
            setLoading(true);
            const data = await fetchMessages(chatId, token);  // ← pass token
            const formatted = data.map(msg => ({
                id: msg.id,
                role: msg.role,
                content: msg.content,
                source: msg.source || null,
                fromDocs: msg.from_docs ?? true,
            }));
            const rebuiltHistory = data.map(msg => ({
                role: msg.role,
                content: msg.content,
            }));
            setMessages(formatted);
            setHistory(rebuiltHistory);
        } catch (err) {
            console.error("Failed to load messages:", err);
        } finally {
            setLoading(false);
        }
    };

    const send = async (input) => {
        if (!input.trim() || isTyping || !chatId || !token) return;
        const trimmedInput = input.trim();
        const userMsg = {
            id: Date.now(), role: "user",
            content: trimmedInput, source: null, fromDocs: true,
        };
        const updatedHistory = [...history, { role: "user", content: trimmedInput }];
        const trimmedHistory = updatedHistory.slice(-MAX_HISTORY);
        setMessages(prev => [...prev, userMsg]);
        setHistory(updatedHistory);
        setIsTyping(true);
        try {
            const data = await sendMessage(chatId, trimmedInput, trimmedHistory, token); // ← pass token
            const answer = data.answer || "No answer found in documents.";
            const source = data.source || null;
            const fromDocs = data.from_docs ?? true;
            setMessages(prev => [...prev, {
                id: Date.now() + 1, role: "assistant",
                content: answer, source, fromDocs,
            }]);
            setHistory(prev => [...prev, { role: "assistant", content: answer }]);
        } catch (err) {
            console.error("Send failed:", err);
            setMessages(prev => [...prev, {
                id: Date.now() + 1, role: "assistant",
                content: "Failed to connect to RAG backend.",
                source: null, fromDocs: false,
            }]);
        } finally {
            setIsTyping(false);
        }
    };

    const clear = () => { setMessages([]); setHistory([]); };
    return { messages, history, isTyping, loading, send, clear };
}