import { useEffect, useState } from "react";

export function useLocalStorage(key, initialValue) {
    const [value, setValue] = useState(() => {
        try {
            const stored = window.localStorage.getItem(key);
            if (stored === null) return initialValue;
            const parsed = JSON.parse(stored);
            return parsed ?? initialValue;
        } catch {
            return initialValue;
        }
    });

    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(value));
        } catch {
            // The feature stays usable in memory when browser storage is unavailable.
        }
    }, [key, value]);

    return [value, setValue];
}
