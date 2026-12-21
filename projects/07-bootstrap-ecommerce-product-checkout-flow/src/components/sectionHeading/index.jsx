function SectionHeading({
    eyebrow,
    title,
    description,
    id,
    titleId = id,
    centered = false,
    className = "",
}) {
    return (
        <header className={`mb-4 ${centered ? "text-center mx-auto" : ""} ${className}`.trim()}>
            {eyebrow ? (
                <p className="small text-uppercase fw-semibold text-primary mb-2">{eyebrow}</p>
            ) : null}
            <h2 className="display-6 fw-semibold mb-3" id={titleId}>
                {title}
            </h2>
            {description ? <p className="lead text-body-secondary mb-0">{description}</p> : null}
        </header>
    );
}

export default SectionHeading;
