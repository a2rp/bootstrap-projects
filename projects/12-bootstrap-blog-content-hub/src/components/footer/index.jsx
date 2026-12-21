import { Link } from "react-router-dom";
import { siteData } from "../../data/siteData.js";

const Footer = () => (
    <footer className="border-top mt-5 py-4">
        <div className="container d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
            <div>
                <Link className="link-body-emphasis fw-semibold text-decoration-none" to="/">
                    {siteData.name}
                </Link>
                <p className="small text-secondary mb-0 mt-1">{siteData.footer.copyright}</p>
            </div>
            <nav className="d-flex flex-wrap gap-3" aria-label="Footer navigation">
                {siteData.navigation.slice(0, 3).map((item) => (
                    <Link
                        className="link-secondary text-decoration-none small"
                        to={item.to}
                        key={item.label}
                    >
                        {item.label}
                    </Link>
                ))}
            </nav>
            <p className="small text-secondary mb-0">
                Built by{" "}
                <a
                    className="link-body-emphasis fw-semibold"
                    href={siteData.footer.profileUrl}
                    target="_blank"
                    rel="noreferrer"
                >
                    {siteData.footer.profileLabel}
                </a>
            </p>
        </div>
    </footer>
);

export default Footer;
