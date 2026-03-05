import ReactMarkdown from "react-markdown";
import { BotAvatar, UserAvatar } from "../common/Avatar";
import CopyButton from "../common/CopyButton";
import SourceBadge from "../common/SourceBadge";

const PROSE = `prose prose-invert prose-sm max-w-none
  prose-p:text-white/80 prose-p:leading-relaxed prose-p:my-1.5
  prose-headings:text-white/90 prose-headings:font-semibold prose-headings:mt-4 prose-headings:mb-2
  prose-h2:text-[15px] prose-h3:text-[14px]
  prose-strong:text-white prose-strong:font-semibold
  prose-li:text-white/80 prose-li:my-0.5 prose-li:leading-relaxed
  prose-ul:my-2 prose-ol:my-2
  prose-hr:border-white/10 prose-hr:my-4
  prose-code:text-blue-300 prose-code:bg-blue-500/10 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-[12.5px]
  prose-pre:bg-[#0a0d12] prose-pre:border prose-pre:border-white/10 prose-pre:rounded-xl`;

export default function Message({ msg, index }) {
    const isUser = msg.role === "user";

    return (
        <div
            className="flex gap-3 py-1 animate-fadeSlideUp"
            style={{ animationDelay: `${index * 20}ms` }}
        >
            {!isUser && <BotAvatar />}

            <div className={`flex-1 min-w-0 ${isUser ? "flex justify-end" : ""}`}>

                {!isUser && (
                    <p className="text-[10.5px] font-semibold uppercase tracking-wider text-blue-400/70 mb-1.5">
                        Nexus RAG
                    </p>
                )}

                <div className={`
          relative group rounded-2xl px-4 py-3 text-[14px] leading-relaxed
          ${isUser
                        ? "bg-[#1a2540] border border-blue-500/20 text-blue-50/90 rounded-br-sm max-w-[80%] ml-auto"
                        : "bg-[#0f1318] border border-white/[0.07] text-white/85 rounded-bl-sm"
                    }
        `}>

                    {isUser
                        ? <p className="whitespace-pre-wrap break-words">{msg.content}</p>
                        : <div className={PROSE}><ReactMarkdown>{msg.content}</ReactMarkdown></div>
                    }

                    {!isUser && <SourceBadge source={msg.source} fromDocs={msg.fromDocs} />}

                    {!isUser && (
                        <div className="flex items-center justify-end mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <CopyButton text={msg.content} />
                        </div>
                    )}
                </div>
            </div>

            {isUser && <UserAvatar />}
        </div>
    );
}