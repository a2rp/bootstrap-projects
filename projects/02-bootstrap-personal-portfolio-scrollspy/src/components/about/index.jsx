function About({ profile, section }) {
    return (
        <section
            className="py-5"
            id={section.id}
            aria-labelledby={`${section.id}-title`}
        >
            <div className="container py-lg-5">
                <div className="row align-items-start gy-4">
                    <div className="col-lg-5">
                        <p className="text-uppercase fw-semibold small mb-2 text-warning">
                            {section.number} / {section.eyebrow}
                        </p>
                        <h2 className="display-5 fw-bold" id={`${section.id}-title`}>
                            {section.title}
                        </h2>
                        <p className="lead mt-3 text-secondary">
                            {section.description}
                        </p>
                    </div>
                    <div className="col-lg-7">
                        <p className="fs-4 fw-semibold">{profile.introduction}</p>
                        <p className="text-secondary">{profile.summary}</p>
                        <div className="d-flex flex-wrap gap-3 mt-4">
                            <a
                                className="btn btn-outline-light"
                                href={profile.website}
                                target="_blank"
                                rel="noreferrer"
                            >
                                Visit my website
                                <i className="bi bi-arrow-up-right ms-2" aria-hidden="true" />
                            </a>
                            <a
                                className="btn btn-outline-light"
                                href={profile.github}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <i className="bi bi-github me-2" aria-hidden="true" />
                                GitHub
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;
