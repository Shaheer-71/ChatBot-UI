import { DocIcon, GlobeIcon } from "../../icons/index";

export default function SourceBadge({ source, fromDocs }) {
    if (!source) return null;
    return (
        <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] border mt-3
      ${fromDocs
                ? "bg-blue-500/8 border-blue-500/15 text-blue-400"
                : "bg-amber-500/8 border-amber-500/15 text-amber-400"
            }`}
        >
            {fromDocs ? <DocIcon size={10} /> : <GlobeIcon size={10} />}
            <span>{source}</span>
        </div>
    );
}