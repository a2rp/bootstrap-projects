import siteData from "../../data/siteData.js";

const Footer = () => {
    return (
        <footer className="border-top py-4 mt-4">
            <div className="container">
                <div className="row align-items-start g-4">
                    <div className="col-12 col-lg-7">
                        <a className="navbar-brand fw-bold" href="#home">
                            <i
                                className="bi bi-grid-1x2-fill text-primary me-2"
                                aria-hidden="true"
                            />
                            {siteData.brand}
                        </a>
                        <p className="small text-body-secondary mt-2 mb-0">
                            {siteData.footer.note}
                        </p>
                    </div>
                    <div className="col-12 col-lg-5">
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
                <div className="border-top mt-4 pt-3 d-flex flex-column flex-sm-row justify-content-between gap-2 small text-body-secondary">
                    <p className="mb-0">
                        &copy; {new Date().getFullYear()} {siteData.brand}. All rights reserved.
                    </p>
                    <a
                        className="link-body-emphasis text-decoration-none"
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
};

export default Footer;
