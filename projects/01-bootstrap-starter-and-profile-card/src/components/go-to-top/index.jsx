import { useEffect, useState } from "react";
import styles from "./styles.module.css";

const GoToTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const updateVisibility = () => {
            setIsVisible(window.scrollY > 300);
        };

        window.addEventListener("scroll", updateVisibility, { passive: true });
        updateVisibility();

        return () => {
            window.removeEventListener("scroll", updateVisibility);
        };
    }, []);

    return (
        <button
            className={`${styles.button}${isVisible ? ` ${styles.visible}` : ""}`}
            type="button"
            aria-label="Scroll to top"
            aria-hidden={!isVisible}
            tabIndex={isVisible ? 0 : -1}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
            {"\u2191"}
        </button>
    );
};

export default GoToTop;
