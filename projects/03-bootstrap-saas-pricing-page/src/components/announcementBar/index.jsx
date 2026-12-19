import siteData from "../../data/siteData.js";

const AnnouncementBar = () => {
    const { announcement } = siteData;

    return (
        <aside
            className="bg-dark text-white py-2"
            aria-label="Pricing announcement"
        >
            <div className="container d-flex flex-wrap justify-content-center align-items-center gap-2 small text-center">
                <span className="badge text-bg-primary">{announcement.label}</span>
                <span>{announcement.message}</span>
                <a className="link-light fw-semibold" href={announcement.href}>
                    {announcement.linkLabel}
                    <i className="bi bi-arrow-right ms-1" aria-hidden="true" />
                </a>
            </div>
        </aside>
    );
};

export default AnnouncementBar;
