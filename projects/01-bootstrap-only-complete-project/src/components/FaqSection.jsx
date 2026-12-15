const questions = [
    {
        question: "How long does delivery take?",
        answer: "Orders are packed within two business days. Standard delivery usually arrives in three to five business days.",
    },
    {
        question: "Can I return an item?",
        answer: "Yes. Unused items can be returned within 30 days of delivery. Contact our team and we will help you arrange it.",
    },
    {
        question: "Where are your products made?",
        answer: "We work with a small group of makers and suppliers. Each product listing includes details about its materials and origin.",
    },
    {
        question: "Do you offer gift packaging?",
        answer: "Gift packaging is available at checkout. You can also add a short note for the recipient.",
    },
];

const FaqSection = () => {
    return (
        <section className="container py-5" id="faq" aria-labelledby="faq-title">
            <div className="row g-4">
                <div className="col-lg-4">
                    <p className="text-uppercase text-secondary small fw-semibold mb-2">A few helpful details</p>
                    <h2 className="display-6 fw-bold" id="faq-title">Good to know.</h2>
                    <p className="text-secondary">The details that make shopping feel simple, from delivery to returns.</p>
                </div>
                <div className="col-lg-8">
                    <div className="accordion" id="faqAccordion">
                        {questions.map((item, index) => {
                            const headingId = `faq-heading-${index}`;
                            const collapseId = `faq-collapse-${index}`;
                            return (
                                <div className="accordion-item" key={item.question}>
                                    <h3 className="accordion-header" id={headingId}>
                                        <button
                                            className={`accordion-button ${index === 0 ? "" : "collapsed"}`}
                                            type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target={`#${collapseId}`}
                                            aria-expanded={index === 0}
                                            aria-controls={collapseId}
                                        >
                                            {item.question}
                                        </button>
                                    </h3>
                                    <div
                                        id={collapseId}
                                        className={`accordion-collapse collapse ${index === 0 ? "show" : ""}`}
                                        aria-labelledby={headingId}
                                        data-bs-parent="#faqAccordion"
                                    >
                                        <div className="accordion-body text-secondary">{item.answer}</div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FaqSection;
