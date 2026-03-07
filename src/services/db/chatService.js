
import { supabase } from "../supabase";

export async function getUserChats(userId) {
    const { data, error } = await supabase
        .from("chats")
        .select("*")
        .eq("user_id", userId)
        .eq("is_deleted", false)
        .order("created_at", { ascending: false });

    if (error) throw error;
    return data;
}

export async function createChat(userId, title = "New conversation") {
    const { data, error } = await supabase
        .from("chats")
        .insert({ user_id: userId, title })
        .select()
        .single();

    if (error) throw error;
    return data;
}

export async function updateChatTitle(chatId, title) {
    const { data, error } = await supabase
        .from("chats")
        .update({ title })
        .eq("id", chatId)
        .select()
        .single();

    if (error) throw error;
    return data;
}

export async function deleteChat(chatId) {
    const { error } = await supabase
        .from("chats")
        .update({ is_deleted: true, deleted_at: new Date().toISOString() })
        .eq("id", chatId);

    if (error) throw error;
}