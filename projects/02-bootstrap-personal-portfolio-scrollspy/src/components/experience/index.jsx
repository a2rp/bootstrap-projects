function TimelineGroup({ title, entries }) {
    if (entries.length === 0) {
        return null;
    }

    return (
        <div className="col-lg-6">
            <h3 className="h4 fw-bold mb-4">{title}</h3>
            <ol className="list-unstyled border-start border-secondary-subtle ps-4 mb-0">
                {entries.map(({ title: entryTitle, organization, period, description }) => (
                    <li className="position-relative pb-4" key={`${entryTitle}-${organization}`}>
                        <span
                            className="position-absolute top-0 start-0 translate-middle p-2 rounded-circle bg-warning border border-dark"
                            aria-hidden="true"
                        />
                        <article className="rounded-4 border border-secondary-subtle bg-dark p-4">
                            <p className="small text-warning fw-semibold mb-2">{period}</p>
                            <h4 className="h5 fw-bold">{entryTitle}</h4>
                            <p className="text-light mb-2">{organization}</p>
                            <p className="text-secondary mb-0">{description}</p>
                        </article>
                    </li>
                ))}
            </ol>
        </div>
    );
}

function Experience({ experience, education = [], section }) {
    const experienceEntries = experience.map(({ role, organization, period, description }) => ({
        title: role,
        organization,
        period,
        description,
    }));

    const educationEntries = education.map(({ degree, institution, period, description }) => ({
        title: degree,
        organization: institution,
        period,
        description,
    }));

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

                <div className="row g-5">
                    <TimelineGroup title="Experience" entries={experienceEntries} />
                    <TimelineGroup title="Education" entries={educationEntries} />
                </div>
            </div>
        </section>
    );
}

export default Experience;
