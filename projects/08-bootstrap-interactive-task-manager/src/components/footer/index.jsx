import { siteData } from "../../data/siteData.js";

function Footer() {
    return (
        <footer className="border-top mt-auto" id="app-footer">
            <div className="container py-4">
                <div className="row align-items-center gy-3">
                    <div className="col-md-6">
                        <p className="fw-semibold mb-1">{siteData.name}</p>
                        <p className="small text-body-secondary mb-1">
                            {siteData.footer.copyright}
                        </p>
                        <p className="small text-body-secondary mb-0">{siteData.footer.note}</p>
                    </div>
                    <div className="col-md-6 text-md-end">
                        <nav
                            className="d-flex flex-wrap justify-content-md-end gap-3 mb-2"
                            aria-label="Footer navigation"
                        >
                            {siteData.navigation.map((item) => (
                                <a
                                    className="small link-secondary"
                                    href={item.href}
                                    key={item.href}
                                >
                                    {item.label}
                                </a>
                            ))}
                        </nav>
                        <p className="small mb-0">
                            Built by{" "}
                            <a href={siteData.footer.profileUrl} target="_blank" rel="noreferrer">
                                Ashish Ranjan
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
