import styles from "./style.module.css";

function Projects({ projects, section }) {
    return (
        <section
            className={styles.projects}
            id={section.id}
            aria-labelledby={`${section.id}-title`}
        >
            <div className={styles.container}>
                <header className={styles.heading}>
                    <p className={styles.eyebrow}>
                        {section.number} / {section.eyebrow}
                    </p>
                    <h2 className={styles.title} id={`${section.id}-title`}>
                        {section.title}
                    </h2>
                    <p className={styles.description}>
                        {section.description}
                    </p>
                </header>

                <div className={styles.grid}>
                    {projects.map(({ title, description, technologies, href, kind }) => (
                        <article className={styles.card} key={title}>
                            <p className={styles.kind}>{kind}</p>
                            <h3 className={styles.cardTitle}>{title}</h3>
                            <p className={styles.cardDescription}>{description}</p>
                            <ul className={styles.technologies}>
                                {technologies.map((technology) => (
                                    <li className={styles.technology} key={technology}>
                                        {technology}
                                    </li>
                                ))}
                            </ul>
                            <a
                                className={styles.link}
                                href={href}
                                target="_blank"
                                rel="noreferrer"
                            >
                                View project
                                <i className="bi bi-arrow-up-right" aria-hidden="true" />
                            </a>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Projects;
