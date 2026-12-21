import { siteData } from "../../data/siteData.js";

function Footer() {
    return (
        <footer className="border-top bg-body-tertiary" aria-label="Site footer">
            <div className="container py-4 py-lg-5">
                <div className="row align-items-start g-4">
                    <div className="col-12 col-lg-6">
                        <a className="navbar-brand fw-bold" href="#top">
                            <span
                                className="badge text-bg-primary rounded-3 px-2 py-2 me-2"
                                aria-hidden="true"
                            >
                                D
                            </span>
                            {siteData.brand}
                        </a>
                        <p className="small text-body-secondary mt-2 mb-0">
                            {siteData.footer.note}
                        </p>
                    </div>
                    <div className="col-12 col-lg-6">
                        <nav aria-label="Footer navigation">
                            <ul className="list-inline d-flex flex-wrap justify-content-lg-end gap-3 mb-0">
                                {siteData.footer.links.map((link) => (
                                    <li className="list-inline-item m-0" key={link.href}>
                                        <a className="link-body-emphasis" href={link.href}>
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>
                </div>
                <div className="border-top mt-4 pt-3 d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2 small text-body-secondary">
                    <p className="mb-0">
                        &copy; {new Date().getFullYear()} {siteData.brand}. All rights reserved.
                    </p>
                    <a
                        className="link-body-emphasis fw-semibold text-decoration-none"
                        href={siteData.footer.profileUrl}
                        target="_blank"
                        rel="noreferrer"
                    >
                        Built by Ashish Ranjan
                        <i className="bi bi-arrow-up-right ms-1" aria-hidden="true" />
                    </a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
