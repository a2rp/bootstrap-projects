const SectionHeading = ({
    eyebrow,
    title,
    description,
    id,
    align = "center",
}) => {
    const alignmentClasses = align === "center" ? "text-center mx-auto" : "";

    return (
        <div className={`mb-4 ${alignmentClasses}`}>
            {eyebrow && (
                <p className="text-uppercase text-primary fw-semibold small mb-2">
                    {eyebrow}
                </p>
            )}
            <h2 className="display-6 fw-bold mb-3" id={id}>
                {title}
            </h2>
            {description && (
                <p className="lead text-body-secondary mb-0">{description}</p>
            )}
        </div>
    );
};

export default SectionHeading;
