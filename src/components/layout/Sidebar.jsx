import { useState } from "react";
import { LogoIcon, PlusIcon, ChatIcon, TrashIcon, ClearIcon } from "../../icons/index";
import ProfilePopup from "./ProfilePopup";
import { CHAT_GROUPS, PROFILE } from "../../constants";
import { useAuth } from "../../context/AuthContext";

export default function Sidebar({ chats, activeChat, onNewChat, onSelectChat, onDeleteChat, onClearChat, open, onClose }) {
    const [hovered, setHovered] = useState(null);
    const [showProfile, setShowProfile] = useState(false);
    const { profile, user } = useAuth();
    const displayName = profile?.name || user?.user_metadata?.full_name || "User";
    const avatarUrl = profile?.avatar_url || user?.user_metadata?.avatar_url;
    const avatarLetter = displayName?.[0]?.toUpperCase() ?? "U";

    return (
        <>
            {open && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden" onClick={onClose} />
            )}

            <aside className={`
        fixed md:relative inset-y-0 left-0 z-50
        flex flex-col w-[272px] shrink-0
        bg-[#0b0e14] border-r border-white/[0.06]
        transition-all duration-300 ease-in-out overflow-hidden
        ${open ? "translate-x-0 opacity-100" : "-translate-x-full md:-translate-x-0 md:w-0 md:border-0 opacity-0 md:opacity-100"}
      `}>

                {/* Logo */}
                <div className="flex items-center gap-3 px-5 py-[18px] border-b border-white/[0.06] shrink-0">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600/30 to-blue-400/10 border border-blue-500/20 flex items-center justify-center">
                        <LogoIcon size={18} />
                    </div>
                    <div>
                        <p className="text-[14px] font-bold text-white tracking-tight leading-none">Nexus RAG</p>
                        <p className="text-[10px] text-white/25 mt-0.5 tracking-wider uppercase">Engineering Assistant</p>
                    </div>
                </div>

                {/* New Chat */}
                <div className="px-3 pt-3 pb-1 shrink-0">
                    <button
                        onClick={onNewChat}
                        className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl
              bg-blue-500/10 hover:bg-blue-500/18 border border-blue-500/20 hover:border-blue-500/35
              text-blue-400 text-[13px] font-medium transition-all duration-200"
                    >
                        <PlusIcon size={14} />
                        New Conversation
                    </button>
                </div>

                {/* Chat List */}
                <nav className="flex-1 overflow-y-auto px-2 py-2 space-y-4">
                    {CHAT_GROUPS.map(group => {
                        const items = chats.filter(c => c.date === group);
                        if (!items.length) return null;
                        return (
                            <div key={group}>
                                <p className="text-[10px] font-semibold uppercase tracking-[0.8px] text-white/20 px-3 py-1">
                                    {group}
                                </p>
                                <div className="space-y-0.5">
                                    {items.map(chat => (
                                        <div
                                            key={chat.id}
                                            onClick={() => onSelectChat(chat.id)}
                                            onMouseEnter={() => setHovered(chat.id)}
                                            onMouseLeave={() => setHovered(null)}
                                            className={`
                        flex items-center gap-2.5 px-3 py-2.5 rounded-xl cursor-pointer
                        text-[13px] transition-all duration-150 border
                        ${activeChat === chat.id
                                                    ? "bg-white/[0.07] text-white border-white/[0.09]"
                                                    : "text-white/40 hover:bg-white/[0.04] hover:text-white/70 border-transparent"}
                      `}
                                        >
                                            <ChatIcon size={12} />
                                            <span className="flex-1 truncate">{chat.title}</span>
                                            {(hovered === chat.id || activeChat === chat.id) && (
                                                <button
                                                    onClick={e => onDeleteChat(e, chat.id)}
                                                    className="text-white/20 hover:text-red-400 transition-colors shrink-0"
                                                >
                                                    <TrashIcon size={12} />
                                                </button>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </nav>

                {/* Bottom */}
                <div className="shrink-0 border-t border-white/[0.06]">
                    <button
                        onClick={onClearChat}
                        className="w-full flex items-center gap-2.5 px-5 py-3 text-white/25 hover:text-red-400 hover:bg-red-500/5 text-[12.5px] transition-all"
                    >
                        <ClearIcon size={13} />
                        Clear conversation
                    </button>

                    {/* User */}
                    <div className="relative border-t border-white/[0.06]">
                        {showProfile && <ProfilePopup onClose={() => setShowProfile(false)} />}
                        <button
                            onClick={() => setShowProfile(p => !p)}
                            className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-white/[0.03] transition-all text-left"
                        >
                            {avatarUrl ? (
                                <img src={avatarUrl} alt={displayName} className="w-8 h-8 rounded-full shrink-0 object-cover" />
                            ) : (
                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-[12px] font-bold text-white shrink-0">
                                    {avatarLetter}
                                </div>
                            )}
                            <div className="flex-1 min-w-0">
                                <p className="text-[13px] font-semibold text-white/80 truncate">{displayName}</p>
                                <p className="text-[11px] text-white/25 truncate">{profile?.email || user?.email}</p>
                            </div>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/20 shrink-0">
                                <polyline points="18 15 12 9 6 15" />
                            </svg>
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
}