import { NavLink } from "react-router-dom";
import { siteData } from "../../data/siteData.js";

function NavigationLinks({ onNavigate }) {
    return (
        <nav className="nav flex-column gap-1" aria-label="Design system sections">
            {siteData.navigation.map((item) => (
                <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === "/"}
                    onClick={onNavigate}
                    className={({ isActive }) =>
                        `nav-link d-flex align-items-center gap-3 rounded-3 ${isActive ? "active fw-semibold" : ""}`
                    }
                >
                    <i className={`bi ${item.icon}`} aria-hidden="true" />
                    {item.label}
                </NavLink>
            ))}
        </nav>
    );
}

export default function Sidebar({ open = false, onClose = () => {} }) {
    const contents = (
        <>
            <NavLink
                to="/"
                className="d-flex align-items-center gap-3 text-decoration-none text-body mb-5"
                onClick={onClose}
            >
                <img
                    src={siteData.logo}
                    alt=""
                    width="40"
                    height="40"
                    className="rounded-3 object-fit-contain"
                />
                <span>
                    <span className="d-block fw-bold fs-5">{siteData.name}</span>
                    <span className="small text-body-secondary">{siteData.descriptor}</span>
                </span>
            </NavLink>
            <p className="small text-uppercase fw-semibold text-body-secondary px-3 mb-2">
                Design system
            </p>
            <NavigationLinks onNavigate={onClose} />
            <div className="mt-auto pt-4">
                <div className="p-3 rounded-4 bg-primary-subtle text-primary-emphasis">
                    <i className="bi bi-stars me-2" aria-hidden="true" />
                    Built for thoughtful interfaces
                </div>
            </div>
        </>
    );

    return (
        <>
            <aside
                className="d-none d-lg-flex flex-column border-end p-4 bg-body"
                aria-label="Primary sidebar"
            >
                {contents}
            </aside>
            {open && (
                <>
                    <button
                        type="button"
                        className="position-fixed top-0 start-0 w-100 h-100 border-0 bg-dark bg-opacity-50 z-3 d-lg-none"
                        aria-label="Close navigation"
                        onClick={onClose}
                    />
                    <aside
                        className="position-fixed top-0 start-0 bottom-0 p-4 bg-body shadow-lg z-3 d-flex flex-column d-lg-none"
                        style={{ width: "min(20rem, 86vw)" }}
                        aria-label="Mobile navigation"
                    >
                        <button
                            className="btn-close align-self-end mb-3"
                            aria-label="Close navigation"
                            onClick={onClose}
                        />
                        {contents}
                    </aside>
                </>
            )}
        </>
    );
}
