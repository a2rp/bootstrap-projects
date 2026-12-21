import { useEffect, useState } from "react";
import { defaultTheme, themes } from "../data/themeData.js";

const themeIds = new Set(themes.map((theme) => theme.id));

const readSavedTheme = () => {
    try {
        const savedTheme = window.localStorage.getItem("forma-theme");
        return themeIds.has(savedTheme) ? savedTheme : defaultTheme;
    } catch {
        return defaultTheme;
    }
};

export function useTheme() {
    const [theme, setTheme] = useState(readSavedTheme);

    useEffect(() => {
        document.documentElement.setAttribute("data-bs-theme", theme);
        try {
            window.localStorage.setItem("forma-theme", theme);
        } catch {
            // Theme switching remains available if browser storage is blocked.
        }
    }, [theme]);

    return { theme, setTheme };
}
