function SectionHeading({
    eyebrow,
    title,
    description,
    titleId,
    centered = false,
    className = "",
}) {
    return (
        <header className={`${centered ? "text-center " : ""}${className}`.trim()}>
            {eyebrow ? (
                <p className="small fw-semibold text-uppercase text-primary mb-2">{eyebrow}</p>
            ) : null}
            <h2 className="display-6 fw-semibold lh-sm mb-3" id={titleId}>
                {title}
            </h2>
            {description ? <p className="lead text-body-secondary mb-0">{description}</p> : null}
        </header>
    );
}

export default SectionHeading;
