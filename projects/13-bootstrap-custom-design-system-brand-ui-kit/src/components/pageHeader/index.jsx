export default function PageHeader({ eyebrow, title, description, actions }) {
    return (
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4 mb-xl-5">
            <div className="mw-100">
                {eyebrow && (
                    <p className="text-primary text-uppercase fw-bold small letter-spacing mb-2">
                        {eyebrow}
                    </p>
                )}
                <h1 className="display-6 fw-bold mb-2">{title}</h1>
                {description && <p className="lead text-body-secondary mb-0">{description}</p>}
            </div>
            {actions && <div className="flex-shrink-0">{actions}</div>}
        </div>
    );
}
