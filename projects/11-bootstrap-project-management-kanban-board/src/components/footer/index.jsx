import { siteData } from "../../data/siteData.js";

export default function Footer() {
    return (
        <footer className="border-top mt-5 py-4" id="about">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
                <div>
                    <div className="fw-semibold">{siteData.productName}</div>
                    <p className="small text-body-secondary mb-1">
                        A frontend-only Kanban workspace demo. Tasks stay in this browser.
                    </p>
                    <small className="text-body-secondary">{siteData.footer.copyright}</small>
                </div>
                <a
                    className="link-body-emphasis text-decoration-none"
                    href={siteData.footer.profileUrl}
                    target="_blank"
                    rel="noreferrer"
                >
                    Built by <span className="fw-semibold">Ashish Ranjan</span>
                    <i className="bi bi-box-arrow-up-right ms-2 small" aria-hidden="true" />
                </a>
            </div>
        </footer>
    );
}
