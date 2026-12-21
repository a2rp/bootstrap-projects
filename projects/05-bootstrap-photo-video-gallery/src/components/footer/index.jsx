import { siteData } from "../../data/siteData.js";

function Footer() {
    return (
        <footer className="border-top py-4 mt-5">
            <div className="container d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
                <div>
                    <p className="fw-semibold mb-1">{siteData.footer.copyrightName}</p>
                    <p className="small text-body-secondary mb-0">
                        &copy; {new Date().getFullYear()} {siteData.footer.copyrightName}. All
                        rights reserved.
                    </p>
                </div>
                <div className="d-flex align-items-center gap-3">
                    <a className="small text-body-secondary text-decoration-none" href="#top">
                        Back to top
                    </a>
                    <a
                        className="small text-body-secondary text-decoration-none"
                        href={siteData.footer.repositoryUrl}
                        target="_blank"
                        rel="noreferrer"
                    >
                        <i className="bi bi-github me-1" aria-hidden="true" />
                        Source
                    </a>
                </div>
                <a
                    className="small text-body-secondary text-decoration-none"
                    href="https://www.ashishranjan.net/"
                    target="_blank"
                    rel="noreferrer"
                >
                    Built by Ashish Ranjan
                </a>
            </div>
        </footer>
    );
}

export default Footer;
