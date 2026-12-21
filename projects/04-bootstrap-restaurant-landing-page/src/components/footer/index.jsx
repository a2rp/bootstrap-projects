import siteData from "../../data/siteData";

function Footer() {
    return (
        <footer className="bg-dark text-light border-top mt-5" aria-label="Site footer">
            <div className="container py-5">
                <div className="row g-4">
                    <div className="col-12 col-lg-5">
                        <a className="navbar-brand fw-bold text-light" href="#home">
                            <i className="bi bi-fire text-danger me-2" aria-hidden="true" />
                            {siteData.brand}
                        </a>
                        <p className="text-white-50 mt-3 mb-0">{siteData.footer.note}</p>
                    </div>
                    <div className="col-6 col-lg-3">
                        <h2 className="h6 text-uppercase">Explore</h2>
                        <ul className="list-unstyled d-grid gap-2 mb-0">
                            {siteData.footer.links.map((link) => (
                                <li key={link.href}>
                                    <a
                                        className="link-light link-underline-opacity-0"
                                        href={link.href}
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="col-12 col-sm-6 col-lg-4">
                        <h2 className="h6 text-uppercase">Get in touch</h2>
                        <ul className="list-unstyled d-grid gap-2 mb-0">
                            <li>
                                <a
                                    className="link-light link-underline-opacity-0"
                                    href={`tel:${siteData.venue.phoneHref}`}
                                >
                                    <i className="bi bi-telephone me-2" aria-hidden="true" />
                                    {siteData.venue.phoneDisplay}
                                </a>
                            </li>
                            <li>
                                <a
                                    className="link-light link-underline-opacity-0 text-break"
                                    href={`mailto:${siteData.venue.email}`}
                                >
                                    <i className="bi bi-envelope me-2" aria-hidden="true" />
                                    {siteData.venue.email}
                                </a>
                            </li>
                            <li>
                                <a
                                    className="link-light link-underline-opacity-0"
                                    href={siteData.venue.mapUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    <i className="bi bi-geo-alt me-2" aria-hidden="true" />
                                    Find us on the map
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                <hr className="border-light border-opacity-25 my-4" />
                <div className="d-flex flex-column flex-md-row justify-content-between gap-2 small text-white-50">
                    <span>
                        © {new Date().getFullYear()} {siteData.footer.copyright}. All rights
                        reserved.
                    </span>
                    <a
                        className="link-light text-decoration-none"
                        href="https://www.ashishranjan.net/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Built by Ashish Ranjan
                    </a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
