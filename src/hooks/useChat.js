import { useState } from "react";
import { sendMessage } from "../services/api";

const MAX_HISTORY = 10;

export default function useChat() {
    const [messages, setMessages] = useState([]);
    const [history, setHistory] = useState([]);
    const [isTyping, setIsTyping] = useState(false);

    const send = async (input) => {
        if (!input.trim() || isTyping) return;

        const userMsg = { id: Date.now(), role: "user", content: input.trim() };
        const userHistory = { role: "user", content: input.trim() };

        // build updated history locally (setState is async)
        const updatedHistory = [...history, userHistory];
        const trimmedHistory = updatedHistory.slice(-MAX_HISTORY);

        setMessages(prev => [...prev, userMsg]);
        setHistory(updatedHistory);
        setIsTyping(true);

        try {
            const data = await sendMessage(input.trim(), trimmedHistory);

            const botMsg = {
                id: Date.now() + 1,
                role: "assistant",
                content: data.answer || "No answer found in documents.",
                source: data.source || null,
                fromDocs: data.from_docs ?? true,
            };

            const botHistory = {
                role: "assistant",
                content: data.answer || "No answer found.",
            };

            setMessages(prev => [...prev, botMsg]);
            setHistory(prev => [...prev, botHistory]);
        } catch (err) {
            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                role: "assistant",
                content: "Failed to connect to RAG backend. Please check the server is running.",
                source: null,
                fromDocs: false,
            }]);
        } finally {
            setIsTyping(false);
        }
    };

    const clear = () => {
        setMessages([]);
        setHistory([]);
    };

    return { messages, history, isTyping, send, clear };
}