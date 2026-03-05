const API_URL = "http://localhost:8000";

export async function sendMessage(question , history) {
    const response = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, history })
    });
    const data = await response.json();
    console.log("API Response:", response.pa);
    return data;

}