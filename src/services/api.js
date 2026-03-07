import { API_URL } from "../constants";

export async function fetchMessages(chatId, token) {
    const response = await fetch(`${API_URL}/chats/${chatId}/messages`, {
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json",
        },
    });
    if (!response.ok) throw new Error(`Server error: ${response.status}`);
    return await response.json();
}

export async function sendMessage(chatId, question, history = [], token) {
    const response = await fetch(`${API_URL}/chats/${chatId}/messages`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({ question, history }),
    });

    console.log("Response status:", response.status);        // ← add
    const data = await response.json();
    console.log("Response data:", data);                     // ← add

    if (!response.ok) throw new Error(`Server error: ${response.status}`);
    return data;
}