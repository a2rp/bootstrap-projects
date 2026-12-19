import styles from "./style.module.css";

function TimelineGroup({ title, entries }) {
    if (entries.length === 0) {
        return null;
    }

    return (
        <div className={styles.group}>
            <h3 className={styles.groupTitle}>{title}</h3>
            <ol className={styles.timeline}>
                {entries.map(({ title: entryTitle, organization, period, description }) => (
                    <li className={styles.item} key={`${entryTitle}-${organization}`}>
                        <span className={styles.marker} aria-hidden="true" />
                        <article className={styles.entry}>
                            <p className={styles.period}>{period}</p>
                            <h4 className={styles.entryTitle}>{entryTitle}</h4>
                            <p className={styles.organization}>{organization}</p>
                            <p className={styles.entryDescription}>{description}</p>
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
            className={styles.experience}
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

                <div className={styles.groups}>
                    <TimelineGroup title="Experience" entries={experienceEntries} />
                    <TimelineGroup title="Education" entries={educationEntries} />
                </div>
            </div>
        </section>
    );
}

export default Experience;
