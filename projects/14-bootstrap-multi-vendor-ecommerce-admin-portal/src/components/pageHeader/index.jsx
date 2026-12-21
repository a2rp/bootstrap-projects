export default function PageHeader({ eyebrow, title, description, actions, children }) {
    return (
        <div className="d-flex flex-column flex-xl-row justify-content-between align-items-xl-end gap-3 mb-4">
            <div className="min-w-0">
                {eyebrow && (
                    <div className="small fw-bold text-uppercase text-primary mb-2">{eyebrow}</div>
                )}
                <h1 className="h2 fw-bold mb-2">{title}</h1>
                {description && <p className="text-body-secondary mb-0">{description}</p>}
                {children}
            </div>
            {actions && <div className="d-flex flex-wrap align-items-center gap-2">{actions}</div>}
        </div>
    );
}
