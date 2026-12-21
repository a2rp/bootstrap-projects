import pricingData from "../../data/pricingData.js";
import SectionHeading from "../sectionHeading/index.jsx";

const Faq = () => {
    return (
        <section id="faq" className="bg-body-tertiary py-5" aria-labelledby="faq-title">
            <div className="container py-lg-4">
                <SectionHeading
                    eyebrow="Questions, answered"
                    title="A few details before you choose"
                    description="Learn how the sample plans and billing options on this demo work."
                    id="faq-title"
                />
                <div
                    className="accordion accordion-flush bg-body rounded-4 shadow-sm mt-4"
                    id="flowbase-faq"
                >
                    {pricingData.faqs.map((item, index) => {
                        const itemId = `flowbase-faq-item-${index + 1}`;
                        const headingId = `${itemId}-heading`;

                        return (
                            <div className="accordion-item" key={item.question}>
                                <h3 className="accordion-header" id={headingId}>
                                    <button
                                        className="accordion-button collapsed fw-semibold"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target={`#${itemId}`}
                                        aria-expanded="false"
                                        aria-controls={itemId}
                                    >
                                        {item.question}
                                    </button>
                                </h3>
                                <div
                                    className="accordion-collapse collapse"
                                    id={itemId}
                                    aria-labelledby={headingId}
                                    data-bs-parent="#flowbase-faq"
                                >
                                    <div className="accordion-body text-body-secondary">
                                        {item.answer}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Faq;
