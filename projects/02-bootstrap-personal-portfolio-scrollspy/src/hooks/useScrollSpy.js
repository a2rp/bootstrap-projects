import { useEffect } from "react";
import ScrollSpy from "bootstrap/js/dist/scrollspy";

export function useScrollSpy(targetSelector) {
    useEffect(() => {
        if (!targetSelector || !document.querySelector(targetSelector)) {
            return undefined;
        }

        const scrollSpy = new ScrollSpy(document.body, {
            target: targetSelector,
            rootMargin: "0px 0px -25%",
        });

        return () => scrollSpy.dispose();
    }, [targetSelector]);
}
