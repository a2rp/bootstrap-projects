import styles from "./style.module.css";

function SectionHeading({
    eyebrow,
    number,
    title,
    description,
    level = 2,
    className = "",
}) {
    const HeadingTag = `h${level}`;

    return (
        <header className={`${styles.sectionHeading} ${className}`.trim()}>
            {(number || eyebrow) && (
                <p className={styles.eyebrow}>
                    {number && <span>{number} / </span>}
                    {eyebrow}
                </p>
            )}
            <HeadingTag className={styles.title}>{title}</HeadingTag>
            {description && (
                <p className={styles.description}>{description}</p>
            )}
        </header>
    );
}

export default SectionHeading;
