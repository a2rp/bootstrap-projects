import { useEffect, useState } from "react";

const storageKey = "daymark-theme";

function getInitialTheme() {
    try {
        const savedTheme = window.localStorage.getItem(storageKey);

        if (savedTheme === "light" || savedTheme === "dark") {
            return savedTheme;
        }
    } catch {
        return document.documentElement.getAttribute("data-bs-theme") || "light";
    }

    const pageTheme = document.documentElement.getAttribute("data-bs-theme");

    if (pageTheme === "light" || pageTheme === "dark") {
        return pageTheme;
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function useTheme() {
    const [theme, setTheme] = useState(getInitialTheme);

    useEffect(() => {
        document.documentElement.setAttribute("data-bs-theme", theme);
        document.querySelector('meta[name="theme-color"]')?.setAttribute(
            "content",
            theme === "dark" ? "#212529" : "#ffffff",
        );

        try {
            window.localStorage.setItem(storageKey, theme);
        } catch {
            // The selected mode still works for this page view if storage is unavailable.
        }
    }, [theme]);

    function toggleTheme() {
        setTheme((currentTheme) => (currentTheme === "light" ? "dark" : "light"));
    }

    return { theme, toggleTheme };
}

export default useTheme;
