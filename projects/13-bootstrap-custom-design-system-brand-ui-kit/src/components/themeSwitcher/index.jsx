import { themes } from "../../data/themeData.js";

export default function ThemeSwitcher({ theme, onChange, compact = false }) {
    return (
        <label className={`d-flex align-items-center gap-2 ${compact ? "" : "w-100"}`}>
            <i className="bi bi-circle-half text-body-secondary" aria-hidden="true" />
            <span className="visually-hidden">Color theme</span>
            <select
                className="form-select form-select-sm"
                aria-label="Choose color theme"
                value={theme}
                onChange={(event) => onChange(event.target.value)}
            >
                {themes.map((option) => (
                    <option key={option.id} value={option.id}>
                        {option.name}
                    </option>
                ))}
            </select>
        </label>
    );
}
