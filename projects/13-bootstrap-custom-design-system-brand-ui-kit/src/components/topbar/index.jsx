import ThemeSwitcher from "../themeSwitcher/index.jsx";

export default function Topbar({ title, theme, onThemeChange, onMenuOpen }) {
    return (
        <header className="border-bottom bg-body px-3 px-xl-4 py-3 d-flex align-items-center justify-content-between gap-3">
            <div className="d-flex align-items-center gap-3">
                <button
                    className="btn btn-outline-secondary d-lg-none"
                    type="button"
                    aria-label="Open navigation"
                    onClick={onMenuOpen}
                >
                    <i className="bi bi-list fs-5" aria-hidden="true" />
                </button>
                <span className="fw-semibold">{title}</span>
            </div>
            <div className="d-flex align-items-center gap-2">
                <span className="small text-body-secondary d-none d-sm-inline">Theme</span>
                <ThemeSwitcher compact theme={theme} onChange={onThemeChange} />
            </div>
        </header>
    );
}
