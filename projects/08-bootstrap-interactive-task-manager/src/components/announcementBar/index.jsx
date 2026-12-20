import { siteData } from "../../data/siteData.js";

function AnnouncementBar() {
    return (
        <div className="border-bottom bg-body-tertiary py-2" role="status">
            <div className="container d-flex align-items-center justify-content-center gap-2 small text-body-secondary">
                <i className="bi bi-shield-check text-success" aria-hidden="true" />
                <span>{siteData.announcement}</span>
            </div>
        </div>
    );
}

export default AnnouncementBar;
