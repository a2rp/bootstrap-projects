import { NavLink } from "react-router-dom";
import { siteData } from "../../data/siteData.js";

function SidebarContent({ onNavigate }) {
    const renderLink = (item) => (
        <NavLink
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            className={({ isActive }) =>
                `sidebar-link nav-link d-flex align-items-center gap-3 rounded-3 px-3 py-2 ${isActive ? "active fw-semibold" : ""}`
            }
        >
            <i className={`bi ${item.icon}`} aria-hidden="true" />
            <span>{item.label}</span>
        </NavLink>
    );

    return (
        <>
            <NavLink
                to="/overview"
                className="d-flex align-items-center gap-3 text-decoration-none text-body mb-4"
                onClick={onNavigate}
            >
                <img
                    src="/logo.png"
                    alt=""
                    width="42"
                    height="42"
                    className="rounded-3 object-fit-contain"
                />
                <span className="min-w-0">
                    <span className="d-block fw-bold fs-5">{siteData.name}</span>
                    <span className="d-block small text-body-secondary text-truncate">
                        {siteData.descriptor}
                    </span>
                </span>
            </NavLink>
            <div className="small text-uppercase fw-semibold text-body-secondary px-3 mb-2">
                Workspace
            </div>
            <nav className="nav flex-column gap-1" aria-label="Marketplace workspace">
                {siteData.navigation.map(renderLink)}
            </nav>
            <div className="small text-uppercase fw-semibold text-body-secondary px-3 mt-4 mb-2">
                Support
            </div>
            <nav className="nav flex-column gap-1" aria-label="Support links">
                {siteData.supportLinks.map(renderLink)}
            </nav>
            <div className="mt-auto pt-4">
                <div className="rounded-4 p-3 bg-primary-subtle text-primary-emphasis">
                    <div className="fw-semibold mb-1">
                        <i className="bi bi-stars me-2" aria-hidden="true" />
                        Need a hand?
                    </div>
                    <p className="small mb-2">
                        Explore the demo workspace and sample marketplace data.
                    </p>
                    <NavLink
                        className="btn btn-primary btn-sm w-100"
                        to="/settings"
                        onClick={onNavigate}
                    >
                        Workspace settings
                    </NavLink>
                </div>
            </div>
        </>
    );
}

export default function Sidebar({ open = false, onClose = () => {} }) {
    return (
        <>
            <aside
                className="app-sidebar d-none d-lg-flex flex-column position-sticky top-0 p-3 p-xl-4"
                aria-label="Primary sidebar"
                style={{ height: "100vh" }}
            >
                <SidebarContent onNavigate={onClose} />
            </aside>
            {open && (
                <>
                    <button
                        className="position-fixed top-0 start-0 w-100 h-100 border-0 bg-dark bg-opacity-50 d-lg-none"
                        style={{ zIndex: 1040 }}
                        type="button"
                        aria-label="Close navigation"
                        onClick={onClose}
                    />
                    <aside
                        className="position-fixed top-0 bottom-0 start-0 bg-white shadow-lg d-flex flex-column p-3 p-xl-4 d-lg-none"
                        style={{ zIndex: 1045, width: "min(20rem, 88vw)" }}
                        aria-label="Mobile navigation"
                    >
                        <button
                            className="btn-close align-self-end mb-3"
                            type="button"
                            aria-label="Close navigation"
                            onClick={onClose}
                        />
                        <SidebarContent onNavigate={onClose} />
                    </aside>
                </>
            )}
        </>
    );
}
