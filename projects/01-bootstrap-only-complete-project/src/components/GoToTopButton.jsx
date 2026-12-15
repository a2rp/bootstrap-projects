import { useEffect, useState } from "react";

const GoToTopButton = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const updateVisibility = () => setIsVisible(window.scrollY > 320);
        updateVisibility();
        window.addEventListener("scroll", updateVisibility, { passive: true });
        return () => window.removeEventListener("scroll", updateVisibility);
    }, []);

    if (!isVisible) return null;

    return (
        <button
            className="btn btn-dark rounded-circle position-fixed bottom-0 end-0 m-3 m-md-4 shadow"
            style={{ width: "3rem", height: "3rem", zIndex: 1030 }}
            type="button"
            aria-label="Go to top"
            title="Go to top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
            <span aria-hidden="true">↑</span>
        </button>
    );
};

export default GoToTopButton;
