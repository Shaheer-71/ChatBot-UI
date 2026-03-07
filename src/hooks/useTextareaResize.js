import { useRef, useEffect } from "react";

export default function useTextareaResize(value, maxHeight = 160) {
    const ref = useRef(null);

    useEffect(() => {
        if (!ref.current) return;
        if (!value) {
            ref.current.style.height = "auto";
            return;
        }
        ref.current.style.height = "auto";
        ref.current.style.height = Math.min(ref.current.scrollHeight, maxHeight) + "px";
    }, [value, maxHeight]);

    return ref;
}