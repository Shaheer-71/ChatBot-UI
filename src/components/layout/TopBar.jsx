import { MenuIcon, ClearIcon } from "../../icons/index";

export default function Topbar({ title, onToggleSidebar, onClearChat, isConnected = true }) {
    return (
        <header className="h-14 shrink-0 flex items-center gap-3 px-4 border-b border-white/[0.06] bg-[#07090d]/90 backdrop-blur-xl z-10">

            {/* Menu toggle */}
            <button
                onClick={onToggleSidebar}
                className="p-2 rounded-lg text-white/25 hover:text-white/70 hover:bg-white/5 transition-all shrink-0"
            >
                <MenuIcon size={17} />
            </button>

            {/* Title */}
            <span className="flex-1 text-[13.5px] font-medium text-white/40 truncate">
                {title}
            </span>

            {/* Right side */}
            <div className="flex items-center gap-4 shrink-0">

                {/* Connection status */}
                <div className="hidden sm:flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${isConnected ? "bg-green-400 status-pulse" : "bg-red-400"}`} />
                    <span className="text-[11px] text-white/25 tracking-wide">
                        {isConnected ? "Connected" : "Disconnected"}
                    </span>
                </div>

                {/* Clear chat */}
                <button
                    onClick={onClearChat}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-white/25 hover:text-red-400 hover:bg-red-500/8 text-[12px] transition-all border border-transparent hover:border-red-500/15"
                >
                    <ClearIcon size={13} />
                    <span className="hidden sm:inline">Clear</span>
                </button>
            </div>
        </header>
    );
}