const SUGGESTIONS = [
    "What is the root gap allowed in fitup?",
    "Explain bolt torquing standards",
    "What does SAES-L-110 say about pipe joints?",
    "Flange selection criteria per ASME B16.5",
];

export default function WelcomeScreen({ onSuggestion }) {
    return (
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 text-center animate-fadeUp">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0d1a2e] to-[#112244] border border-blue-500/25 flex items-center justify-center mb-5 shadow-xl shadow-blue-900/20">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="#4f8ef7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </div>

            <h1 className="text-3xl md:text-4xl font-['Instrument_Serif'] text-white/90 tracking-tight mb-3">
                Nexus RAG Assistant
            </h1>
            <p className="text-[15px] text-white/45 max-w-md leading-relaxed mb-10">
                Ask anything about your engineering documents — SAES standards, piping specs, bolt torquing, and more.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full max-w-[680px]">
                {SUGGESTIONS.map((s, i) => (
                    <button
                        key={i}
                        onClick={() => onSuggestion(s)}
                        className="flex items-center gap-3 px-4 py-3.5 bg-[#111720] border border-white/6 rounded-xl text-[13.5px] text-white/50 text-left hover:bg-[#161d28] hover:border-white/12 hover:text-white/80 hover:-translate-y-px transition-all duration-150 font-[inherit]"
                    >
                        <span className="text-blue-400 shrink-0 transition-transform group-hover:translate-x-1">→</span>
                        <span>{s}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}