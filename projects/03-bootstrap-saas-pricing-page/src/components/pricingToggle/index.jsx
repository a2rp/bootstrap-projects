import pricingData from "../../data/pricingData.js";

const PricingToggle = ({ value, onChange }) => {
    const { billing } = pricingData;

    return (
        <fieldset className="border-0 p-0 m-0 text-center">
            <legend className="fs-6 fw-semibold mb-3">Choose your billing frequency</legend>
            <div className="btn-group" role="group" aria-label="Billing frequency">
                <button
                    className={`btn ${value === "monthly" ? "btn-primary" : "btn-outline-primary"}`}
                    type="button"
                    aria-pressed={value === "monthly"}
                    onClick={() => onChange("monthly")}
                >
                    {billing.monthlyLabel}
                </button>
                <button
                    className={`btn ${value === "yearly" ? "btn-primary" : "btn-outline-primary"}`}
                    type="button"
                    aria-pressed={value === "yearly"}
                    onClick={() => onChange("yearly")}
                >
                    {billing.yearlyLabel}
                    <span className="badge text-bg-success ms-2">{billing.yearlyNote}</span>
                </button>
            </div>
        </fieldset>
    );
};

export default PricingToggle;
