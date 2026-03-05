export default function TypingIndicator() {
    return (
        <div className="flex items-start gap-3 py-1.5 animate-fadeUp">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#0d1a2e] to-[#112244] border border-blue-500/25 flex items-center justify-center shrink-0">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="#4f8ef7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </div>
            <div className="bg-[#111720] border border-white/7 rounded-2xl rounded-bl-sm px-4 py-3">
                <p className="text-[10.5px] font-semibold uppercase tracking-wider text-blue-400 mb-2">Nexus RAG</p>
                <div className="flex gap-1.5 items-center">
                    {[0, 1, 2].map(i => (
                        <span
                            key={i}
                            className="block w-1.5 h-1.5 rounded-full bg-white/30 dot-bounce"
                            style={{ animationDelay: `${i * 180}ms` }}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}