import { LogoIcon } from "../../icons";
import { SUGGESTIONS } from "../../constants";

export default function WelcomeScreen({ onSuggestion }) {
    return (
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 text-center animate-fadeSlideUp">

            {/* Logo */}
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0d1a2e] to-[#112244] border border-blue-500/25 flex items-center justify-center mb-5 shadow-xl shadow-blue-900/20">
                <LogoIcon size={28} />
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-white/90 tracking-tight mb-3">
                Nexus RAG Assistant
            </h1>
            <p className="text-[15px] text-white/40 max-w-md leading-relaxed mb-10">
                Ask anything about your engineering documents — SAES standards, piping specs, bolt torquing, and more.
            </p>

            {/* Suggestions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full max-w-[680px]">
                {SUGGESTIONS.map((s, i) => (
                    <button
                        key={i}
                        onClick={() => onSuggestion(s.q)}
                        className="flex items-start gap-3 px-4 py-3.5 rounded-xl text-left
              bg-[#0f1318] border border-white/[0.07] hover:border-blue-500/25
              hover:bg-[#111825] transition-all duration-150 group font-[inherit]"
                    >
                        <span className="text-blue-400/60 shrink-0 mt-px group-hover:text-blue-400 transition-colors">→</span>
                        <div>
                            <p className="text-[13px] font-semibold text-white/60 group-hover:text-white/80 transition-colors">
                                {s.label}
                            </p>
                            <p className="text-[11.5px] text-white/25 mt-0.5 leading-snug">{s.q}</p>
                        </div>
                    </button>
                ))}
            </div>

            <p className="mt-10 text-[11px] text-white/15 tracking-wider uppercase">
                Powered by SAES Documents · RAG Architecture
            </p>
        </div>
    );
}