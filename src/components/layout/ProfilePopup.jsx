import { PROFILE } from "../../constants";

export default function ProfilePopup({ onClose }) {
    return (
        <>
            <div className="fixed inset-0 z-50" onClick={onClose} />
            <div className="absolute bottom-full left-0 right-0 mb-2 mx-2 z-50
        bg-[#0f1318] border border-white/[0.09] rounded-2xl shadow-2xl shadow-black/50
        overflow-hidden animate-fadeSlideUp">

                {/* Header */}
                <div className="flex items-center gap-3 px-4 py-4 border-b border-white/[0.06]">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-[14px] font-bold text-white shrink-0">
                        {PROFILE.avatar}
                    </div>
                    <div>
                        <p className="text-[14px] font-semibold text-white">{PROFILE.name}</p>
                        <p className="text-[12px] text-white/35">{PROFILE.email}</p>
                    </div>
                    <div className="ml-auto flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-400 status-pulse" />
                        <span className="text-[11px] text-green-400">Pro</span>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 divide-x divide-white/[0.06] border-b border-white/[0.06]">
                    {PROFILE.stats.map(s => (
                        <div key={s.label} className="flex flex-col items-center py-3">
                            <p className="text-[16px] font-bold text-white">{s.value}</p>
                            <p className="text-[10px] text-white/30 mt-0.5">{s.label}</p>
                        </div>
                    ))}
                </div>

                {/* Menu */}
                <div className="py-1.5">
                    {PROFILE.menu.map(item => (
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
                    <button className="w-full flex items-center gap-3 px-4 py-2.5 text-[13px] text-red-400/70 hover:text-red-400 hover:bg-red-500/5 transition-all rounded-xl text-left">
                        <span>→</span> Sign out
                    </button>
                </div>
            </div>
        </>
    );
}