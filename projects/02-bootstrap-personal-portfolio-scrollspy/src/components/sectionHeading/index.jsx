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
        <header className={`section-heading ${className}`.trim()}>
            {(number || eyebrow) && (
                <p className="section-heading__eyebrow">
                    {number && <span>{number} / </span>}
                    {eyebrow}
                </p>
            )}
            <HeadingTag className="section-heading__title">{title}</HeadingTag>
            {description && (
                <p className="section-heading__description">{description}</p>
            )}
        </header>
    );
}

export default SectionHeading;
