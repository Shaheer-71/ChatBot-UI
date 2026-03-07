import { BotAvatar } from "../common/Avatar";

export default function TypingIndicator() {
    return (
        <div className="flex items-start gap-3 py-1 animate-fadeIn">

            <BotAvatar />

            <div className="bg-[#0f1318] border border-white/[0.07] rounded-2xl rounded-bl-sm px-4 py-3">
                <p className="text-[10.5px] font-semibold uppercase tracking-wider text-blue-400/70 mb-2">
                    Nexus RAG
                </p>
                <div className="flex gap-1.5 items-center">
                    {[0, 1, 2].map(i => (
                        <span
                            key={i}
                            className="block w-1.5 h-4 rounded-full bg-white/20 blink-bar"
                            style={{ animationDelay: `${i * 150}ms` }}
                        />
                    ))}
                </div>
            </div>

        </div>
    );
}