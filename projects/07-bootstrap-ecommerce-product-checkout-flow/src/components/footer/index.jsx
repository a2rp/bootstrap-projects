import { siteData } from "../../data/siteData.js";

function Footer() {
    return (
        <footer className="border-top bg-body-tertiary py-4 py-lg-5">
            <div className="container">
                <div className="row align-items-center g-4">
                    <div className="col-lg-5">
                        <a
                            className="navbar-brand d-inline-flex align-items-center gap-2 fw-bold mb-2"
                            href="#top"
                        >
                            <span
                                className="d-inline-flex align-items-center justify-content-center rounded-circle bg-primary text-white fw-bold"
                                style={{ width: "2rem", height: "2rem" }}
                                aria-hidden="true"
                            >
                                {siteData.mark}
                            </span>
                            {siteData.brand}
                        </a>
                        <p className="small text-body-secondary mb-0">
                            {siteData.tagline} A frontend-only learning demo, with no real checkout
                            or payment processing.
                        </p>
                    </div>
                    <div className="col-lg-4">
                        <nav className="d-flex flex-wrap gap-3" aria-label="Footer navigation">
                            {siteData.footerLinks.map((link) => (
                                <a
                                    className="small link-secondary"
                                    href={link.href}
                                    key={link.href}
                                >
                                    {link.label}
                                </a>
                            ))}
                        </nav>
                    </div>
                    <div className="col-lg-3 text-lg-end">
                        <p className="small text-body-secondary mb-1">
                            Questions?{" "}
                            <a href={`mailto:${siteData.support.email}`}>
                                {siteData.support.email}
                            </a>
                        </p>
                        <p className="small text-body-secondary mb-0">
                            © {new Date().getFullYear()} {siteData.brand}. All rights reserved.
                            <span className="d-block mt-1">
                                Built by{" "}
                                <a
                                    href={siteData.creator.profileUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    {siteData.creator.name}
                                </a>
                            </span>
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
