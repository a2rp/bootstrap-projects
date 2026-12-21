import { useState } from "react";
import pricingData from "../../data/pricingData.js";
import PricingCard from "../pricingCard/index.jsx";
import PricingToggle from "../pricingToggle/index.jsx";
import SectionHeading from "../sectionHeading/index.jsx";

const Pricing = () => {
    const [billingPeriod, setBillingPeriod] = useState("monthly");

    return (
        <section id="pricing" className="container py-5" aria-labelledby="pricing-title">
            <SectionHeading
                eyebrow="Plans and pricing"
                title="A plan for the way your team works"
                description="Start with the essentials, then choose more room and control as your work grows."
                id="pricing-title"
            />
            <div className="my-5">
                <PricingToggle value={billingPeriod} onChange={setBillingPeriod} />
                <p className="small text-body-secondary text-center mt-3 mb-0">
                    Yearly plans are billed once per year. The monthly option is billed monthly.
                </p>
            </div>
            <div className="row g-4 align-items-stretch" aria-live="polite">
                {pricingData.plans.map((plan) => (
                    <div className="col-12 col-lg-4" key={plan.id}>
                        <PricingCard plan={plan} billingPeriod={billingPeriod} />
                    </div>
                ))}
            </div>
            <p className="small text-body-secondary text-center mt-4 mb-0">
                Sample prices are in US dollars and shown per member. This demo does not process
                payments.
            </p>
        </section>
    );
};

export default Pricing;
