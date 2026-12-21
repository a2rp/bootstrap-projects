import pricingData from "../../data/pricingData.js";
import SectionHeading from "../sectionHeading/index.jsx";

const FeatureComparison = () => {
    return (
        <section id="compare" className="container py-5" aria-labelledby="compare-title">
            <SectionHeading
                eyebrow="Plan comparison"
                title="See what is included in each plan"
                description="Compare the essentials side by side before deciding what fits your team."
                id="compare-title"
            />
            <div className="table-responsive border rounded-4 shadow-sm mt-4">
                <table className="table table-striped table-hover align-middle mb-0">
                    <caption className="visually-hidden">
                        Features included in the Flowbase Starter, Pro, and Business plans
                    </caption>
                    <thead className="table-light">
                        <tr>
                            <th className="p-3" scope="col">
                                Feature
                            </th>
                            {pricingData.plans.map((plan) => (
                                <th className="p-3" scope="col" key={plan.id}>
                                    {plan.name}
                                    {plan.popular && (
                                        <span className="badge text-bg-primary ms-2">Popular</span>
                                    )}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {pricingData.comparisonFeatures.map((feature) => (
                            <tr key={feature.name}>
                                <th className="p-3 fw-semibold" scope="row">
                                    {feature.name}
                                </th>
                                {feature.values.map((value, index) => (
                                    <td
                                        className="p-3"
                                        key={`${feature.name}-${pricingData.plans[index].id}`}
                                    >
                                        {value === "Not included" ? (
                                            <span className="text-body-secondary">
                                                Not included
                                            </span>
                                        ) : (
                                            value
                                        )}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <p className="small text-body-secondary mt-3 mb-0">
                All plan names, prices, and features are illustrative content for this frontend
                demo.
            </p>
        </section>
    );
};

export default FeatureComparison;
