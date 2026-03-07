import { useAuth } from "../../context/AuthContext";

export default function ProfilePopup({ onClose }) {
    const { user, profile, signOut } = useAuth();

    const handleSignOut = async () => {
        onClose();
        await signOut();
    };

    const displayName = profile?.name || user?.user_metadata?.full_name || "User";
    const displayEmail = profile?.email || user?.email || "";
    const avatarUrl = profile?.avatar_url || user?.user_metadata?.avatar_url;
    const avatarLetter = displayName?.[0]?.toUpperCase() ?? "U";

    const MENU = [
        { icon: "⚙️", label: "Settings" },
        { icon: "📄", label: "My Documents" },
        { icon: "🔑", label: "API Keys" },
        { icon: "💡", label: "Help & Support" },
    ];

    return (
        <>
            <div className="fixed inset-0 z-50" onClick={onClose} />
            <div className="absolute bottom-full left-0 right-0 mb-2 mx-2 z-50
        bg-[#0f1318] border border-white/[0.09] rounded-2xl shadow-2xl shadow-black/50
        overflow-hidden animate-fadeSlideUp">

                {/* Header */}
                <div className="flex items-center gap-3 px-4 py-4 border-b border-white/[0.06]">
                    {avatarUrl ? (
                        <img
                            src={avatarUrl}
                            alt={displayName}
                            className="w-10 h-10 rounded-full shrink-0 object-cover"
                        />
                    ) : (
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-[14px] font-bold text-white shrink-0">
                            {avatarLetter}
                        </div>
                    )}
                    <div className="flex-1 min-w-0">
                        <p className="text-[14px] font-semibold text-white truncate">{displayName}</p>
                        <p className="text-[12px] text-white/35 truncate">{displayEmail}</p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-400 status-pulse" />
                        <span className="text-[11px] text-green-400">Active</span>
                    </div>
                </div>

                {/* Menu */}
                <div className="py-1.5">
                    {MENU.map(item => (
                        <button key={item.label}
                            className="w-full flex items-center gap-3 px-4 py-2.5 text-[13px] text-white/50 hover:text-white/85 hover:bg-white/[0.04] transition-all text-left"
                        >
                            <span className="text-[14px]">{item.icon}</span>
                            {item.label}
                        </button>
                    ))}
                </div>

                {/* Sign out */}
                <div className="border-t border-white/[0.06] p-1.5">
                    <button
                        onClick={handleSignOut}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-[13px] text-red-400/70 hover:text-red-400 hover:bg-red-500/5 transition-all rounded-xl text-left"
                    >
                        <span>→</span> Sign out
                    </button>
                </div>
            </div>
        </>
    );
}