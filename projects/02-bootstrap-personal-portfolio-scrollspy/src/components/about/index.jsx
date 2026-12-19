import styles from "./style.module.css";

function About({ profile, section }) {
    return (
        <section
            className={styles.about}
            id={section.id}
            aria-labelledby={`${section.id}-title`}
        >
            <div className={styles.container}>
                <div className={styles.layout}>
                    <div className={styles.heading}>
                        <p className={styles.eyebrow}>
                            {section.number} / {section.eyebrow}
                        </p>
                        <h2 className={styles.title} id={`${section.id}-title`}>
                            {section.title}
                        </h2>
                        <p className={styles.description}>
                            {section.description}
                        </p>
                    </div>
                    <div className={styles.details}>
                        <p className={styles.introduction}>{profile.introduction}</p>
                        <p className={styles.summary}>{profile.summary}</p>
                        <div className={styles.actions}>
                            <a
                                className={`${styles.action} ${styles.actionPrimary}`}
                                href={profile.website}
                                target="_blank"
                                rel="noreferrer"
                            >
                                Visit my website
                                <i className="bi bi-arrow-up-right" aria-hidden="true" />
                            </a>
                            <a
                                className={styles.action}
                                href={profile.github}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <i className="bi bi-github" aria-hidden="true" />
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
