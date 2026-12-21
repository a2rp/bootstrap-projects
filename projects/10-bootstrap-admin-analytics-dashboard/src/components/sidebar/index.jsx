import { Offcanvas } from "bootstrap";
import { NavLink } from "react-router-dom";
import { siteData } from "../../data/siteData.js";

function SidebarLinks({ onNavigate }) {
    const handleNavigate = () => {
        if (onNavigate) {
            Offcanvas.getOrCreateInstance(document.getElementById("dashboardSidebar")).hide();
        }
    };

    return (
        <>
            <div className="d-flex align-items-center gap-2 mb-5 px-2">
                <img
                    src={siteData.logo}
                    alt=""
                    width="38"
                    height="38"
                    className="rounded-3 object-fit-contain"
                />
                <span className="fs-5 fw-bold text-dark">
                    {siteData.name}
                    <span className="text-primary">.</span>
                </span>
            </div>
            <div className="small text-uppercase fw-semibold text-secondary px-2 mb-2">
                Workspace
            </div>
            <nav className="nav nav-pills flex-column gap-1" aria-label="Workspace navigation">
                {siteData.navigation.map((item) => (
                    <NavLink
                        key={item.label}
                        to={item.href}
                        end={item.href === "/"}
                        onClick={handleNavigate}
                        className={({ isActive }) =>
                            `nav-link d-flex align-items-center gap-3 ${isActive ? "active" : "text-secondary"}`
                        }
                    >
                        <i className={`bi ${item.icon}`} aria-hidden="true" />
                        {item.label}
                    </NavLink>
                ))}
            </nav>
            <div className="small text-uppercase fw-semibold text-secondary px-2 mt-4 mb-2">
                Support
            </div>
            <nav className="nav nav-pills flex-column gap-1" aria-label="Support navigation">
                {siteData.accountNavigation.map((item) => (
                    <NavLink
                        key={item.label}
                        to={item.href}
                        end
                        className={({ isActive }) =>
                            `nav-link d-flex align-items-center gap-3 ${isActive ? "active" : "text-secondary"}`
                        }
                        onClick={handleNavigate}
                    >
                        <i className={`bi ${item.icon}`} aria-hidden="true" />
                        {item.label}
                    </NavLink>
                ))}
            </nav>
            <div className="mt-auto pt-5">
                <div className="rounded-4 bg-primary-subtle p-3">
                    <div className="fw-semibold text-primary mb-1">Need a hand?</div>
                    <p className="small text-secondary mb-3">
                        Visit the help center for tips and answers.
                    </p>
                    <NavLink
                        to="/help"
                        className="btn btn-sm btn-primary w-100"
                        onClick={handleNavigate}
                    >
                        Open help center
                    </NavLink>
                </div>
            </div>
        </>
    );
}

export default function Sidebar() {
    return (
        <>
            <aside className="d-none d-lg-flex flex-column col-lg-2 min-vh-100 bg-white border-end p-3 position-sticky top-0">
                <SidebarLinks />
            </aside>
            <div
                className="offcanvas offcanvas-start"
                tabIndex="-1"
                id="dashboardSidebar"
                aria-labelledby="dashboardSidebarLabel"
            >
                <div className="offcanvas-header">
                    <h2 className="offcanvas-title visually-hidden" id="dashboardSidebarLabel">
                        Dashboard navigation
                    </h2>
                    <button
                        type="button"
                        className="btn-close ms-auto"
                        data-bs-dismiss="offcanvas"
                        aria-label="Close navigation"
                    />
                </div>
                <div className="offcanvas-body d-flex flex-column pt-0">
                    <SidebarLinks onNavigate={() => {}} />
                </div>
            </div>
        </>
    );
}
