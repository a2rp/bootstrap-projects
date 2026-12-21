function ThemeToggle({ theme, onToggle }) {
    const nextTheme = theme === "light" ? "dark" : "light";

    return (
        <button
            className="btn btn-outline-secondary rounded-pill d-inline-flex align-items-center gap-2 px-3"
            type="button"
            onClick={onToggle}
            aria-label={`Switch to ${nextTheme} mode`}
            aria-pressed={theme === "dark"}
            title={`Switch to ${nextTheme} mode`}
        >
            <i
                className={`bi ${theme === "light" ? "bi-moon-stars-fill" : "bi-sun-fill"}`}
                aria-hidden="true"
            />
            <span>{theme === "light" ? "Dark mode" : "Light mode"}</span>
        </button>
    );
}

export default ThemeToggle;
