import { experienceOptions, roleOptions } from "../../data/onboardingData.js";
import FormField from "../formField/index.jsx";

function ProfileStep({ values, errors, onChange }) {
    return (
        <div>
            <div className="row g-3">
                <div className="col-12">
                    <FormField
                        as="select"
                        id="role"
                        name="role"
                        label="Your role"
                        value={values.role}
                        onChange={onChange}
                        options={roleOptions}
                        placeholder="Select your role"
                        required
                        error={errors.role}
                    />
                </div>
                <div className="col-12">
                    <FormField
                        id="organization"
                        name="organization"
                        label="Organization"
                        value={values.organization}
                        onChange={onChange}
                        placeholder="For example, Northstar Studio"
                        autoComplete="organization"
                        helpText="Optional. You can leave this blank."
                    />
                </div>
                <div className="col-12">
                    <FormField
                        as="select"
                        id="experience"
                        name="experience"
                        label="How familiar are you with workspace tools?"
                        value={values.experience}
                        onChange={onChange}
                        options={experienceOptions}
                        placeholder="Choose your experience level"
                        required
                        error={errors.experience}
                    />
                </div>
            </div>
            <div className="d-flex align-items-center gap-2 small text-body-secondary mt-2">
                <i className="bi bi-person-badge text-primary" aria-hidden="true" />
                <span>Your answers help tailor this example workspace.</span>
            </div>
        </div>
    );
}

export default ProfileStep;
