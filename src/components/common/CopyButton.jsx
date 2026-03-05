import { useState } from "react";
import { CopyIcon, CheckIcon } from "../../icons/index";

export default function CopyButton({ text }) {
    const [copied, setCopied] = useState(false);

    const copy = () => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <button
            onClick={copy}
            className={`flex items-center gap-1.5 px-2 py-1 rounded-md text-[11px] transition-all
        ${copied
                    ? "text-green-400 bg-green-400/10"
                    : "text-white/20 hover:text-white/60 hover:bg-white/5"
                }`}
        >
            {copied ? <CheckIcon size={11} /> : <CopyIcon size={11} />}
            {copied ? "Copied" : "Copy"}
        </button>
    );
}