function Skills({ skills, section }) {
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
                    {skills.map(({ category, items }) => (
                        <div className="col-md-6 col-xl-3" key={category}>
                            <article className="h-100 rounded-4 border border-secondary-subtle bg-dark p-4">
                                <div className="d-flex align-items-center justify-content-between gap-3 mb-4">
                                    <h3 className="h5 fw-bold mb-0">{category}</h3>
                                    <span className="badge rounded-pill text-bg-secondary">
                                        {items.length}
                                    </span>
                                </div>
                                <ul className="list-unstyled d-flex flex-wrap gap-2 mb-0">
                                    {items.map((item) => (
                                        <li
                                            className="badge rounded-pill border border-secondary-subtle bg-dark-subtle text-light fw-normal px-3 py-2"
                                            key={item}
                                        >
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Skills;
