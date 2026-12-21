import FormField from "../formField/index.jsx";

function AccountStep({ values, errors, onChange }) {
    return (
        <div>
            <div className="row g-3">
                <div className="col-12">
                    <FormField
                        id="full-name"
                        name="fullName"
                        label="Full name"
                        value={values.fullName}
                        onChange={onChange}
                        placeholder="For example, Alex Morgan"
                        autoComplete="name"
                        required
                        error={errors.fullName}
                    />
                </div>
                <div className="col-12">
                    <FormField
                        id="email"
                        name="email"
                        label="Work email"
                        type="email"
                        value={values.email}
                        onChange={onChange}
                        placeholder="alex@company.com"
                        autoComplete="email"
                        helpText="This sample stays in the current page and is not sent anywhere."
                        required
                        error={errors.email}
                    />
                </div>
            </div>
            <div
                className="alert alert-light border d-flex gap-3 align-items-start mb-0"
                role="note"
            >
                <i className="bi bi-shield-lock text-primary fs-5" aria-hidden="true" />
                <p className="small text-body-secondary mb-0">
                    This is a guided UI demo. No password is requested, and no account will be
                    created.
                </p>
            </div>
        </div>
    );
}

export default AccountStep;
