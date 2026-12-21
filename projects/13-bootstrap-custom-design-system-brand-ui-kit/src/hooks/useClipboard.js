import { useEffect, useRef, useState } from "react";

export function useClipboard(resetAfter = 1800) {
    const [copied, setCopied] = useState(false);
    const timeoutRef = useRef(null);

    useEffect(() => () => window.clearTimeout(timeoutRef.current), []);

    const copy = async (text) => {
        try {
            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(text);
            } else {
                const field = document.createElement("textarea");
                field.value = text;
                field.setAttribute("readonly", "");
                field.style.position = "fixed";
                field.style.opacity = "0";
                document.body.append(field);
                field.select();
                const success = document.execCommand("copy");
                field.remove();
                if (!success) throw new Error("Clipboard copy was blocked");
            }
            setCopied(true);
            window.clearTimeout(timeoutRef.current);
            timeoutRef.current = window.setTimeout(() => setCopied(false), resetAfter);
            return true;
        } catch {
            setCopied(false);
            return false;
        }
    };

    return { copied, copy };
}
