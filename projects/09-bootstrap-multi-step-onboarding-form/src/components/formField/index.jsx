function FormField({
    id,
    name,
    label,
    value,
    onChange,
    type = "text",
    as = "input",
    options = [],
    placeholder,
    helpText,
    error,
    required = false,
    autoComplete,
}) {
    const helpId = helpText ? `${id}-help` : undefined;
    const errorId = error ? `${id}-error` : undefined;
    const describedBy = [helpId, errorId].filter(Boolean).join(" ") || undefined;
    const className = `${as === "select" ? "form-select" : "form-control"}${error ? " is-invalid" : ""}`;
    const commonProps = {
        id,
        name,
        value,
        onChange: (event) => onChange(name, event.target.value),
        className,
        required,
        "aria-invalid": error ? "true" : undefined,
        "aria-describedby": describedBy,
    };

    return (
        <div className="mb-3">
            <label className="form-label fw-semibold" htmlFor={id}>
                {label}
                {required ? (
                    <span className="text-danger ms-1" aria-hidden="true">
                        *
                    </span>
                ) : null}
            </label>
            {as === "select" ? (
                <select {...commonProps}>
                    <option value="">{placeholder || "Choose an option"}</option>
                    {options.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            ) : as === "textarea" ? (
                <textarea {...commonProps} rows={3} placeholder={placeholder} />
            ) : (
                <input
                    {...commonProps}
                    type={type}
                    placeholder={placeholder}
                    autoComplete={autoComplete}
                />
            )}
            {helpText ? (
                <div className="form-text" id={helpId}>
                    {helpText}
                </div>
            ) : null}
            {error ? (
                <div className="invalid-feedback" id={errorId}>
                    {error}
                </div>
            ) : null}
        </div>
    );
}

export default FormField;
