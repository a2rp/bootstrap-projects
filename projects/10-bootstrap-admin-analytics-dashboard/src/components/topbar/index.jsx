import { Dropdown } from "bootstrap";
import { siteData } from "../../data/siteData.js";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { alertData } from "../../data/dashboardData.js";

export default function Topbar({ onMenuClick, searchValue = "", onSearchChange }) {
    const location = useLocation();
    const navigate = useNavigate();
    const currentItem = [...siteData.navigation, ...siteData.accountNavigation].find(
        (item) => item.href === location.pathname,
    );
    const pageTitle = currentItem?.label ?? "Overview";

    const handleSearch = (value) => {
        onSearchChange?.(value);
        if (value && location.pathname !== "/transactions") navigate("/transactions");
    };

    const toggleExclusiveDropdown = (event, otherDropdownId) => {
        event.stopPropagation();
        Dropdown.getInstance(document.getElementById(otherDropdownId))?.hide();
        Dropdown.getOrCreateInstance(event.currentTarget).toggle();
    };

    return (
        <header className="sticky-top d-flex align-items-center justify-content-between gap-3 border-bottom bg-white px-3 px-xl-4 py-3">
            <div className="d-flex align-items-center gap-3 flex-grow-1">
                <button
                    type="button"
                    className="btn btn-light d-lg-none"
                    data-bs-toggle="offcanvas"
                    data-bs-target="#dashboardSidebar"
                    aria-controls="dashboardSidebar"
                    aria-label="Open navigation"
                    onClick={onMenuClick}
                >
                    <i className="bi bi-list fs-5" aria-hidden="true" />
                </button>
                <span className="fw-semibold d-none d-md-inline">{pageTitle}</span>
                <label
                    className="input-group input-group-sm d-none d-md-flex ms-auto"
                    style={{ maxWidth: "340px" }}
                >
                    <span className="input-group-text bg-body-tertiary border-end-0">
                        <i className="bi bi-search" aria-hidden="true" />
                    </span>
                    <input
                        className="form-control bg-body-tertiary border-start-0"
                        type="search"
                        value={searchValue}
                        onChange={(event) => handleSearch(event.target.value)}
                        placeholder="Search transactions..."
                        aria-label="Search transactions"
                    />
                </label>
            </div>
            <div className="d-flex align-items-center gap-2 gap-md-3">
                <div className="dropdown">
                    <button
                        id="notificationsDropdown"
                        type="button"
                        className="btn btn-light position-relative"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                        aria-label={`${siteData.notifications} notifications`}
                        onClick={(event) => toggleExclusiveDropdown(event, "profileDropdown")}
                    >
                        <i className="bi bi-bell" aria-hidden="true" />
                        <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                            {siteData.notifications}
                        </span>
                    </button>
                    <div
                        className="dropdown-menu dropdown-menu-end p-0 mt-2 shadow border-0"
                        aria-labelledby="notificationsDropdown"
                        style={{ width: "320px", maxWidth: "calc(100vw - 2rem)" }}
                    >
                        <div className="d-flex align-items-center justify-content-between px-3 py-2 border-bottom">
                            <span className="fw-semibold">Notifications</span>
                            <span className="badge text-bg-primary">
                                {siteData.notifications} new
                            </span>
                        </div>
                        <div className="list-group list-group-flush">
                            {alertData.map((alert) => (
                                <div className="list-group-item px-3 py-3" key={alert.title}>
                                    <div className="d-flex align-items-start gap-2">
                                        <span
                                            className={`rounded-2 bg-${alert.tone}-subtle text-${alert.tone} p-2`}
                                        >
                                            <i className={`bi ${alert.icon}`} aria-hidden="true" />
                                        </span>
                                        <div className="min-w-0">
                                            <div className="small fw-semibold">{alert.title}</div>
                                            <div className="small text-secondary">
                                                {alert.detail}
                                            </div>
                                            <div className="small text-secondary mt-1">
                                                {alert.time}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <Link
                            className="dropdown-item text-center text-primary py-2"
                            to="/analytics"
                        >
                            View all updates
                        </Link>
                    </div>
                </div>
                <div className="vr d-none d-sm-block" />
                <div className="dropdown">
                    <button
                        id="profileDropdown"
                        type="button"
                        className="btn btn-link text-decoration-none text-start d-flex align-items-center gap-2 p-0"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                        aria-label={`Open ${siteData.profile.name} account menu`}
                        onClick={(event) => toggleExclusiveDropdown(event, "notificationsDropdown")}
                    >
                        <img
                            src={siteData.profile.image}
                            alt=""
                            width="48"
                            height="32"
                            className="rounded-1 object-fit-contain"
                        />
                        <span className="d-none d-sm-block">
                            <span className="d-block small fw-semibold text-dark">
                                {siteData.profile.name}
                            </span>
                            <span className="d-block small text-secondary">
                                {siteData.profile.role}
                            </span>
                        </span>
                        <i
                            className="bi bi-chevron-down small text-secondary d-none d-sm-block"
                            aria-hidden="true"
                        />
                    </button>
                    <div
                        className="dropdown-menu dropdown-menu-end mt-2 shadow border-0"
                        aria-labelledby="profileDropdown"
                        style={{ minWidth: "220px" }}
                    >
                        <div className="px-3 py-2 border-bottom">
                            <div className="small fw-semibold">{siteData.profile.name}</div>
                            <div className="small text-secondary">{siteData.profile.role}</div>
                        </div>
                        <Link className="dropdown-item py-2" to="/settings">
                            <i className="bi bi-gear me-2" aria-hidden="true" />
                            Workspace settings
                        </Link>
                        <Link className="dropdown-item py-2" to="/help">
                            <i className="bi bi-question-circle me-2" aria-hidden="true" />
                            Help center
                        </Link>
                        <a
                            className="dropdown-item py-2"
                            href={siteData.footer.profileUrl}
                            target="_blank"
                            rel="noreferrer"
                        >
                            <i className="bi bi-box-arrow-up-right me-2" aria-hidden="true" />
                            Visit profile website
                        </a>
                    </div>
                </div>
            </div>
        </header>
    );
}
