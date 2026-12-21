import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { siteData } from "../../data/siteData.js";

export default function Topbar({ title, onMenuOpen }) {
    const [openMenu, setOpenMenu] = useState(null);
    const [search, setSearch] = useState("");
    const menuRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        const closeOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) setOpenMenu(null);
        };
        const closeOnEscape = (event) => {
            if (event.key === "Escape") setOpenMenu(null);
        };
        document.addEventListener("pointerdown", closeOutside);
        document.addEventListener("keydown", closeOnEscape);
        return () => {
            document.removeEventListener("pointerdown", closeOutside);
            document.removeEventListener("keydown", closeOnEscape);
        };
    }, []);

    const handleSearch = (event) => {
        event.preventDefault();
        const value = search.trim();
        navigate(value ? `/orders?q=${encodeURIComponent(value)}` : "/orders");
        setOpenMenu(null);
    };

    const toggleMenu = (menu) => setOpenMenu((current) => (current === menu ? null : menu));

    return (
        <header className="app-topbar px-3 px-xl-4 d-flex align-items-center justify-content-between gap-3">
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
            <div className="d-flex align-items-center gap-2 gap-sm-3" ref={menuRef}>
                <form className="d-none d-md-flex" role="search" onSubmit={handleSearch}>
                    <label className="visually-hidden" htmlFor="global-order-search">
                        Search orders
                    </label>
                    <div
                        className="input-group input-group-sm"
                        style={{ width: "min(19rem, 28vw)" }}
                    >
                        <span className="input-group-text bg-body">
                            <i className="bi bi-search" aria-hidden="true" />
                        </span>
                        <input
                            id="global-order-search"
                            className="form-control"
                            placeholder="Search orders, customers..."
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                        />
                    </div>
                </form>
                <div className="position-relative">
                    <button
                        className="btn btn-light position-relative"
                        type="button"
                        aria-label="Notifications"
                        aria-expanded={openMenu === "notifications"}
                        onClick={() => toggleMenu("notifications")}
                    >
                        <i className="bi bi-bell" aria-hidden="true" />
                        <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill text-bg-danger">
                            3<span className="visually-hidden">unread notifications</span>
                        </span>
                    </button>
                    {openMenu === "notifications" && (
                        <div
                            className="dropdown-menu dropdown-menu-end show p-0 shadow border-0"
                            style={{ width: "min(22rem, calc(100vw - 2rem))" }}
                        >
                            <div className="d-flex align-items-center justify-content-between px-3 py-3 border-bottom">
                                <strong>Notifications</strong>
                                <span className="badge text-bg-primary">3 new</span>
                            </div>
                            {siteData.notifications.map((notification) => (
                                <div
                                    className="d-flex gap-3 px-3 py-3 border-bottom"
                                    key={notification.id}
                                >
                                    <span
                                        className={`metric-icon bg-${notification.tone}-subtle text-${notification.tone}-emphasis`}
                                    >
                                        <i
                                            className={`bi ${notification.icon}`}
                                            aria-hidden="true"
                                        />
                                    </span>
                                    <div className="min-w-0">
                                        <div className="fw-semibold small">
                                            {notification.title}
                                        </div>
                                        <div className="small text-body-secondary">
                                            {notification.detail}
                                        </div>
                                        <div className="small text-body-tertiary mt-1">
                                            {notification.time}
                                        </div>
                                    </div>
                                </div>
                            ))}
                            <Link
                                className="dropdown-item text-center py-3 text-primary"
                                to="/analytics"
                                onClick={() => setOpenMenu(null)}
                            >
                                Review marketplace activity{" "}
                                <i className="bi bi-arrow-right ms-1" aria-hidden="true" />
                            </Link>
                        </div>
                    )}
                </div>
                <div className="position-relative">
                    <button
                        className="btn btn-white d-flex align-items-center gap-2 text-start"
                        type="button"
                        aria-expanded={openMenu === "profile"}
                        aria-label="Open workspace profile menu"
                        onClick={() => toggleMenu("profile")}
                    >
                        <img
                            src={siteData.profile.image}
                            alt=""
                            width="38"
                            height="38"
                            className="rounded-circle object-fit-cover"
                        />
                        <span className="d-none d-lg-block lh-sm">
                            <span className="d-block fw-semibold small">
                                {siteData.profile.name}
                            </span>
                            <span className="d-block small text-body-secondary mt-1">
                                {siteData.profile.role}
                            </span>
                        </span>
                        <i className="bi bi-chevron-down small" aria-hidden="true" />
                    </button>
                    {openMenu === "profile" && (
                        <div className="dropdown-menu dropdown-menu-end show shadow border-0">
                            <div className="px-3 py-2 border-bottom">
                                <strong className="d-block small">{siteData.profile.name}</strong>
                                <span className="small text-body-secondary">
                                    {siteData.profile.role}
                                </span>
                            </div>
                            <Link
                                className="dropdown-item py-2"
                                to="/settings"
                                onClick={() => setOpenMenu(null)}
                            >
                                <i className="bi bi-gear me-2" aria-hidden="true" />
                                Workspace settings
                            </Link>
                            <a
                                className="dropdown-item py-2"
                                href={siteData.profileUrl}
                                target="_blank"
                                rel="noreferrer"
                                onClick={() => setOpenMenu(null)}
                            >
                                <i className="bi bi-box-arrow-up-right me-2" aria-hidden="true" />
                                Profile website
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
