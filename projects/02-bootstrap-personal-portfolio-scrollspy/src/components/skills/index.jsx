import styles from "./style.module.css";

function Skills({ skills, section }) {
    return (
        <section
            className={styles.skills}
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
                    {skills.map(({ category, items }) => (
                        <article className={styles.card} key={category}>
                            <div className={styles.cardHeading}>
                                <h3 className={styles.category}>{category}</h3>
                                <span
                                    className={styles.count}
                                    aria-label={`${items.length} skills`}
                                >
                                    {items.length}
                                </span>
                            </div>
                            <ul className={styles.list}>
                                {items.map((item) => (
                                    <li className={styles.item} key={item}>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Skills;
