import PageHeader from "../../components/pageHeader/index.jsx";
import { themes } from "../../data/themeData.js";

export default function Themes({ theme, onChange }) {
    return (
        <div className="container-fluid py-4 py-xl-5 px-3 px-xl-5">
            <PageHeader
                eyebrow="Color modes"
                title="One system, three ways to see it."
                description="Switch the full interface between light, dark, and high-contrast modes. Your choice is remembered in this browser."
                actions={
                    <span className="badge rounded-pill bg-success-subtle text-success-emphasis px-3 py-2">
                        <i className="bi bi-check2-circle me-1" aria-hidden="true" />
                        Saved locally
                    </span>
                }
            />
            <div className="alert alert-primary d-flex gap-2 align-items-start">
                <i className="bi bi-lightbulb mt-1" aria-hidden="true" />
                <span>
                    Theme switching updates Bootstrap's <code>data-bs-theme</code> attribute on the
                    document and stores the preference in localStorage.
                </span>
            </div>
            <div className="row g-4 mt-1">
                {themes.map((option) => (
                    <div className="col-lg-4" key={option.id}>
                        <article
                            className={
                                "card h-100 rounded-4 overflow-hidden " +
                                (theme === option.id
                                    ? "border-primary border-2 shadow"
                                    : "border shadow-sm")
                            }
                        >
                            <div className="card-header d-flex justify-content-between align-items-center bg-body py-3">
                                <span className="fw-semibold">
                                    <i
                                        className={"bi " + option.icon + " text-primary me-2"}
                                        aria-hidden="true"
                                    />
                                    {option.name}
                                </span>
                                {theme === option.id && (
                                    <span className="badge text-bg-primary">Active</span>
                                )}
                            </div>
                            <div
                                className="card-body p-4"
                                data-bs-theme={option.id}
                                style={{
                                    background:
                                        option.id === "light"
                                            ? "#f5f7fb"
                                            : option.id === "dark"
                                              ? "#111522"
                                              : "#000",
                                    color: option.id === "light" ? "#172033" : "#fff",
                                }}
                            >
                                <div className="border rounded-4 p-3 bg-body text-body">
                                    <div className="d-flex justify-content-between">
                                        <span className="fw-semibold">Workspace overview</span>
                                        <span
                                            className={
                                                "badge " +
                                                (option.id === "contrast"
                                                    ? "text-bg-warning"
                                                    : "bg-primary-subtle text-primary-emphasis")
                                            }
                                        >
                                            Ready
                                        </span>
                                    </div>
                                    <p className="small text-body-secondary mt-2 mb-3">
                                        A quick preview of surfaces, text, and emphasis.
                                    </p>
                                    <button className="btn btn-primary btn-sm" type="button">
                                        Primary action
                                    </button>
                                </div>
                            </div>
                            <div className="card-body">
                                <p className="text-body-secondary">{option.description}</p>
                                <button
                                    className={
                                        "btn w-100 " +
                                        (theme === option.id
                                            ? "btn-outline-secondary"
                                            : "btn-primary")
                                    }
                                    disabled={theme === option.id}
                                    onClick={() => onChange(option.id)}
                                >
                                    {theme === option.id
                                        ? "Currently active"
                                        : "Use " + option.name + " theme"}
                                </button>
                            </div>
                        </article>
                    </div>
                ))}
            </div>
            <div className="card border-0 shadow-sm rounded-4 mt-4">
                <div className="card-body p-4">
                    <h2 className="h5">Theme design notes</h2>
                    <div className="row g-3 mt-1">
                        <div className="col-md-4">
                            <strong>Light</strong>
                            <p className="small text-body-secondary mb-0">
                                Bright canvas, clear surface separation, and brand violet actions.
                            </p>
                        </div>
                        <div className="col-md-4">
                            <strong>Dark</strong>
                            <p className="small text-body-secondary mb-0">
                                Deep neutral surfaces with a softened violet accent.
                            </p>
                        </div>
                        <div className="col-md-4">
                            <strong>High contrast</strong>
                            <p className="small text-body-secondary mb-0">
                                Black canvas, white boundaries, and yellow emphasis for clear
                                distinction.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
