function SectionHeading({ eyebrow, title, description, id, className = "" }) {
    return (
        <div className={`mb-4 ${className}`.trim()}>
            {eyebrow ? (
                <p className="small fw-semibold text-primary text-uppercase mb-2">{eyebrow}</p>
            ) : null}
            <h2 className="h3 fw-bold mb-2" id={id}>
                {title}
            </h2>
            {description ? <p className="text-body-secondary mb-0">{description}</p> : null}
        </div>
    );
}

export default SectionHeading;
