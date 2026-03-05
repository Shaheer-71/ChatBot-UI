import { PROFILE } from "../../constants";

export function BotAvatar() {
    return (
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-600/30 to-blue-400/10 border border-blue-500/25 flex items-center justify-center shrink-0 mt-0.5">
            <svg width="13" height="13" viewBox="0 0 32 32" fill="none">
                <path d="M16 4L4 10l12 6 12-6-12-6z" fill="#3b82f6" />
                <path d="M4 16l12 6 12-6" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" />
            </svg>
        </div>
    );
}

export function UserAvatar() {
    return (
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-[11px] font-bold text-white shrink-0 mt-0.5">
            {PROFILE.avatar}
        </div>
    );
}