import siteData from "../../data/siteData";
import SectionHeading from "../sectionHeading";

function VisitUs() {
    return (
        <section id="visit" className="container py-5" aria-label="Visit the restaurant">
            <div className="row g-4 g-lg-5">
                <div className="col-lg-5">
                    <SectionHeading
                        eyebrow="Find us"
                        title="Come by, we’ll save you a seat."
                        description="We are a sample restaurant concept based in Indiranagar, Bengaluru."
                    />
                    <address className="mb-3">
                        <strong className="d-block mb-1">{siteData.venue.name}</strong>
                        {siteData.venue.address.map((line) => (
                            <span className="d-block text-body-secondary" key={line}>
                                {line}
                            </span>
                        ))}
                    </address>
                    <div className="d-flex flex-wrap gap-2">
                        <a
                            className="btn btn-outline-danger"
                            href={siteData.venue.mapUrl}
                            target="_blank"
                            rel="noreferrer"
                        >
                            <i className="bi bi-geo-alt me-2" aria-hidden="true" />
                            Open map
                        </a>
                        <a
                            className="btn btn-outline-secondary"
                            href={`tel:${siteData.venue.phoneHref}`}
                        >
                            <i className="bi bi-telephone me-2" aria-hidden="true" />
                            {siteData.venue.phoneDisplay}
                        </a>
                    </div>
                    <a className="d-inline-block mt-3" href={`mailto:${siteData.venue.email}`}>
                        <i className="bi bi-envelope me-2" aria-hidden="true" />
                        {siteData.venue.email}
                    </a>
                </div>
                <div className="col-lg-7">
                    <div className="card h-100 shadow-sm">
                        <div className="card-body p-4">
                            <h3 className="h4 mb-4">
                                <i className="bi bi-clock me-2 text-danger" aria-hidden="true" />
                                Opening hours
                            </h3>
                            <ul className="list-group list-group-flush">
                                {siteData.openingHours.map((schedule) => (
                                    <li
                                        className="list-group-item px-0 d-flex justify-content-between flex-wrap gap-2"
                                        key={schedule.days}
                                    >
                                        <span className="fw-semibold">{schedule.days}</span>
                                        <span className="text-body-secondary">
                                            {schedule.hours}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                            <p className="small text-body-secondary mt-4 mb-0">
                                Venue details and opening times are sample content for a frontend
                                demo.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default VisitUs;
