function SectionHeading({ eyebrow, title, description, className = "" }) {
    return (
        <div className={`mb-4 ${className}`.trim()}>
            {eyebrow ? (
                <p className="text-uppercase fw-semibold small text-secondary mb-2">
                    {eyebrow}
                </p>
            ) : null}
            <h2 className="display-6 fw-semibold mb-3">{title}</h2>
            {description ? (
                <p className="lead text-body-secondary mb-0">{description}</p>
            ) : null}
        </div>
    );
}

export default SectionHeading;
