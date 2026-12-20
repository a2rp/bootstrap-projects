import { siteData } from "../../data/siteData.js";

function AnnouncementBar() {
    return (
        <div className="bg-dark text-white py-2" role="note" aria-label="Store announcement">
            <p className="container small text-center mb-0">
                <i className="bi bi-truck me-2" aria-hidden="true" />
                {siteData.announcement}
                <a className="link-light ms-2" href="#details">
                    Details
                    <span className="visually-hidden"> about delivery and returns</span>
                </a>
            </p>
        </div>
    );
}

export default AnnouncementBar;
