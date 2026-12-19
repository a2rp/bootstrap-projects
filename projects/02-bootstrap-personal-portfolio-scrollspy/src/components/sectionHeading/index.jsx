const SectionHeading = ({ eyebrow, title, description, centered = false }) => {
    return (
        <div className={`mb-4 ${centered ? "text-center" : ""}`}>
            {eyebrow && (
                <p className="mb-2 text-uppercase text-primary fw-semibold small">
                    {eyebrow}
                </p>
            )}
            <h2 className="display-6 fw-bold mb-3">{title}</h2>
            {description && (
                <p className="fs-5 text-body-secondary mb-0">{description}</p>
            )}
        </div>
    );
};

export default SectionHeading;
