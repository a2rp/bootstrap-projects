const SectionHeading = ({ eyebrow, title, description, className = "" }) => (
    <div className={`mb-4 ${className}`.trim()}>
        {eyebrow && (
            <p className="small fw-semibold text-uppercase text-secondary mb-2">
                {eyebrow}
            </p>
        )}
        <h2 className="display-6 fw-semibold mb-2">{title}</h2>
        {description && <p className="lead text-secondary mb-0">{description}</p>}
    </div>
);

export default SectionHeading;
