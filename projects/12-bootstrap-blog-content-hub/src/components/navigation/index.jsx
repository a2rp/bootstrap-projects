import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { siteData } from "../../data/siteData.js";

const Navigation = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        if (!location.hash) return;

        const targetId = decodeURIComponent(location.hash.slice(1));
        window.requestAnimationFrame(() => {
            document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
        });
    }, [location.hash, location.pathname, location.search]);

    return (
        <nav
            className="navbar navbar-expand-lg bg-body border-bottom sticky-top"
            aria-label="Main navigation"
        >
            <div className="container py-2">
                <Link className="navbar-brand d-flex align-items-center gap-2 fw-bold fs-4" to="/">
                    <img
                        src="/logo.png"
                        alt=""
                        width="38"
                        height="38"
                        className="object-fit-contain"
                    />
                    <span>{siteData.name}</span>
                </Link>
                <button
                    className="navbar-toggler"
                    type="button"
                    aria-controls="site-navigation"
                    aria-expanded={isMenuOpen}
                    aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                    onClick={() => setIsMenuOpen((open) => !open)}
                >
                    <span className="navbar-toggler-icon" />
                </button>
                <div
                    className={`collapse navbar-collapse ${isMenuOpen ? "show" : ""}`}
                    id="site-navigation"
                >
                    <div className="navbar-nav ms-auto align-items-lg-center gap-lg-3 pt-3 pt-lg-0">
                        {siteData.navigation.map((item) => (
                            <Link
                                className="nav-link"
                                key={item.label}
                                to={item.to}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {item.label}
                            </Link>
                        ))}
                        <Link
                            className="btn btn-dark rounded-pill px-4"
                            to="/#newsletter"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Get the Sunday Note
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navigation;
