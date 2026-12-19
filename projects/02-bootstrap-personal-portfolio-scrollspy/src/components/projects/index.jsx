function Projects({ projects, section }) {
    return (
        <section
            className="py-5 border-top"
            id={section.id}
            aria-labelledby={`${section.id}-title`}
        >
            <div className="container py-lg-5">
                <header className="mb-5">
                    <p className="text-uppercase fw-semibold small mb-2 text-warning">
                        {section.number} / {section.eyebrow}
                    </p>
                    <h2 className="display-5 fw-bold" id={`${section.id}-title`}>
                        {section.title}
                    </h2>
                    <p className="lead mt-3 text-secondary mb-0">
                        {section.description}
                    </p>
                </header>

                <div className="row g-4">
                    {projects.map(({ title, description, technologies, href, kind }) => (
                        <div className="col-md-6" key={title}>
                            <article className="h-100 d-flex flex-column rounded-4 border border-secondary-subtle bg-dark p-4 p-lg-5">
                                <p className="small text-warning text-uppercase fw-semibold mb-3">
                                    {kind}
                                </p>
                                <h3 className="h4 fw-bold">{title}</h3>
                                <p className="text-secondary mt-2">{description}</p>
                                <ul className="list-unstyled d-flex flex-wrap gap-2 mt-auto pt-3 mb-4">
                                    {technologies.map((technology) => (
                                        <li
                                            className="badge rounded-pill border border-secondary-subtle bg-dark-subtle text-light fw-normal px-3 py-2"
                                            key={technology}
                                        >
                                            {technology}
                                        </li>
                                    ))}
                                </ul>
                                <a
                                    className="link-warning link-offset-2 link-underline-opacity-0 link-underline-opacity-75-hover fw-semibold"
                                    href={href}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    View project
                                    <i className="bi bi-arrow-up-right ms-2" aria-hidden="true" />
                                </a>
                            </article>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Projects;
