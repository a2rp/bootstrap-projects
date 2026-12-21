import { siteData } from "../../data/siteData.js";

function AnnouncementBar() {
    return (
        <div className="bg-primary-subtle text-body border-bottom" role="status">
            <div className="container py-2 d-flex flex-wrap justify-content-center align-items-center gap-2 small text-center">
                <span className="fw-semibold">{siteData.announcement.label}</span>
                <span className="d-none d-sm-inline" aria-hidden="true">
                    ·
                </span>
                <span>{siteData.announcement.detail}</span>
                <a
                    className="link-body-emphasis fw-semibold text-nowrap"
                    href={siteData.announcement.href}
                >
                    {siteData.announcement.linkLabel}
                    <i className="bi bi-arrow-up-right ms-1" aria-hidden="true" />
                </a>
            </div>
        </div>
    );
}

export default AnnouncementBar;
