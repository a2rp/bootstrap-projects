import { useState } from "react";
import { siteData } from "../../data/siteData.js";

export default function Navigation() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav
            className="navbar navbar-expand-lg bg-white border-bottom sticky-top"
            aria-label="Main navigation"
        >
            <div className="container-fluid px-3 px-xl-4">
                <a
                    className="navbar-brand d-flex align-items-center gap-2 fw-bold"
                    href="#board"
                    onClick={() => setMenuOpen(false)}
                >
                    <img
                        src={siteData.logo}
                        alt=""
                        width="38"
                        height="38"
                        className="rounded-3 object-fit-contain"
                    />
                    <span>
                        {siteData.name}
                        <span className="text-primary">.</span>
                    </span>
                </a>
                <button
                    className="navbar-toggler"
                    type="button"
                    aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={menuOpen}
                    aria-controls="boardNavbar"
                    onClick={() => setMenuOpen((open) => !open)}
                >
                    <span className={`bi ${menuOpen ? "bi-x-lg" : "bi-list"}`} aria-hidden="true" />
                </button>
                <div
                    className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`}
                    id="boardNavbar"
                >
                    <div className="navbar-nav ms-auto align-items-lg-center gap-lg-2 py-2 py-lg-0">
                        {siteData.navigation.map((item) => (
                            <a
                                className="nav-link px-lg-3"
                                href={item.href}
                                key={item.href}
                                onClick={() => setMenuOpen(false)}
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>
                    <div className="d-flex align-items-center gap-2 border-top mt-2 pt-3 d-lg-none">
                        <img
                            src={siteData.logo}
                            alt=""
                            width="40"
                            height="30"
                            className="rounded-2 object-fit-contain bg-dark flex-shrink-0"
                        />
                        <div className="small">
                            <div className="fw-semibold">Ashish Ranjan</div>
                            <div className="text-body-secondary">Workspace owner</div>
                        </div>
                    </div>
                </div>
                <div className="d-none d-lg-flex align-items-center gap-2 ms-4 border-start ps-4">
                    <img
                        src={siteData.logo}
                        alt=""
                        width="40"
                        height="30"
                        className="rounded-2 object-fit-contain bg-dark flex-shrink-0"
                    />
                    <div className="small lh-sm">
                        <div className="fw-semibold">Ashish Ranjan</div>
                        <div className="text-body-secondary">Workspace owner</div>
                    </div>
                </div>
            </div>
        </nav>
    );
}
