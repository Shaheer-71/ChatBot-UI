import { useRef, useEffect } from "react";
import { SendIcon } from "../../icons";

export default function ChatInput({ input, setInput, onSend, isTyping }) {
    const ref = useRef(null);
    const canSend = input.trim().length > 0 && !isTyping;

    const handleKey = e => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            if (canSend) onSend();
        }
    };

    const handleInput = e => {
        setInput(e.target.value);
        e.target.style.height = "auto";
        e.target.style.height = Math.min(e.target.scrollHeight, 160) + "px";
    };

    // reset height when input cleared
    useEffect(() => {
        if (!input && ref.current) ref.current.style.height = "auto";
    }, [input]);

    return (
        <div className="shrink-0 px-4 pb-5 pt-2">
            <div className="max-w-[780px] mx-auto">

                {/* Input box */}
                <div className={`
          flex items-end gap-3 px-4 py-3 rounded-2xl
          bg-[#0f1318] border transition-all duration-200
          ${canSend
                        ? "border-blue-500/30 shadow-lg shadow-blue-950/20"
                        : "border-white/[0.08]"
                    }
          focus-within:border-blue-500/30 focus-within:shadow-lg focus-within:shadow-blue-950/20
        `}>
                    <textarea
                        ref={ref}
                        value={input}
                        onChange={handleInput}
                        onKeyDown={handleKey}
                        placeholder="Ask anything about your engineering documents..."
                        rows={1}
                        className="flex-1 bg-transparent outline-none border-none resize-none text-[14px] text-white/85 placeholder-white/20 leading-relaxed font-[inherit] py-0.5  max-h-[160px] overflow-y-auto"
                        style={{ scrollbarWidth: "none" }}
                    />

                    <button
                        onClick={onSend}
                        disabled={!canSend}
                        className={`w-9 h-9 rounded-xl shrink-0 flex items-center justify-centertransition-all duration-200
              ${canSend
                                ? "bg-blue-500 hover:bg-blue-400 text-white shadow-lg shadow-blue-700/30 hover:shadow-blue-600/40 hover:-translate-y-px cursor-pointer"
                                : "bg-white/5 text-white/15 cursor-not-allowed"
                            }
            `}
                    >
                        {isTyping ? (
                            <div className="w-4 h-4 border-2 border-white/20 border-t-white/60 rounded-full spin" />
                        ) : (
                            <SendIcon size={14} />
                        )}
                    </button>
                </div>

                {/* Hint */}
                <p className="text-center mt-2 text-[11px] text-white/15 hidden sm:block">
                    <kbd className="font-[inherit] bg-white/5 border border-white/10 rounded px-1.5 py-px text-[10px]">Enter</kbd>
                    {" "}send &nbsp;·&nbsp;{" "}
                    <kbd className="font-[inherit] bg-white/5 border border-white/10 rounded px-1.5 py-px text-[10px]">Shift+Enter</kbd>
                    {" "}new line
                </p>
            </div>
        </div>
    );
}