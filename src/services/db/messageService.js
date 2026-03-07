
import { supabase } from "../supabase";


export async function getChatMessages(chatId) {
    const { data, error } = await supabase
        .from("messages")
        .select("*")
        .eq("chat_id", chatId)
        .eq("is_deleted", false)
        .order("created_at", { ascending: true });

    if (error) throw error;
    return data;
}

export async function saveMessage({ chatId, role, content, source = null, fromDocs = true }) {
    const { data, error } = await supabase
        .from("messages")
        .insert({
            chat_id: chatId,
            role,
            content,
            source,
            from_docs: fromDocs,
        })
        .select()
        .single();

    if (error) throw error;
    return data;
}

export async function deleteChatMessages(chatId) {
    const { error } = await supabase
        .from("messages")
        .update({ is_deleted: true, deleted_at: new Date().toISOString() })
        .eq("chat_id", chatId);

    if (error) throw error;
}