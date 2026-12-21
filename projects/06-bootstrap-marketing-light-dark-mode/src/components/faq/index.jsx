import { marketingData } from "../../data/marketingData.js";
import SectionHeading from "../sectionHeading/index.jsx";

function Faq() {
    const { faq } = marketingData;

    return (
        <section
            className="bg-body-tertiary border-top border-bottom py-5 py-lg-6"
            id="faq"
            aria-labelledby="faq-title"
        >
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-9 col-xl-8">
                        <SectionHeading
                            eyebrow={faq.eyebrow}
                            title={faq.title}
                            titleId="faq-title"
                            centered
                            className="mb-4 mb-lg-5"
                        />
                        <div
                            className="accordion accordion-flush border rounded-4 overflow-hidden"
                            id="daymark-faq"
                        >
                            {faq.items.map((item, index) => {
                                const headingId = `daymark-faq-heading-${index}`;
                                const panelId = `daymark-faq-panel-${index}`;
                                const isOpen = index === 0;

                                return (
                                    <div className="accordion-item" key={item.question}>
                                        <h3 className="accordion-header" id={headingId}>
                                            <button
                                                className={`accordion-button fw-semibold ${isOpen ? "" : "collapsed"}`}
                                                type="button"
                                                data-bs-toggle="collapse"
                                                data-bs-target={`#${panelId}`}
                                                aria-expanded={isOpen}
                                                aria-controls={panelId}
                                            >
                                                {item.question}
                                            </button>
                                        </h3>
                                        <div
                                            className={`accordion-collapse collapse ${isOpen ? "show" : ""}`}
                                            id={panelId}
                                            aria-labelledby={headingId}
                                            data-bs-parent="#daymark-faq"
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
                </div>
            </div>
        </section>
    );
}

export default Faq;
