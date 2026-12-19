import { useEffect } from "react";
import { ScrollSpy } from "bootstrap";

const useScrollSpy = () => {
    useEffect(() => {
        const navigation = document.querySelector("#portfolio-navbar");

        if (!navigation) {
            return undefined;
        }

        const scrollSpy = ScrollSpy.getOrCreateInstance(document.body, {
            target: "#portfolio-navbar",
            rootMargin: "0px 0px -25%",
            smoothScroll: true,
        });

        scrollSpy.refresh();

        const handleResize = () => scrollSpy.refresh();
        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
            scrollSpy.dispose();
        };
    }, []);
};

export default useScrollSpy;
