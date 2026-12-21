import { Link } from "react-router-dom";

const questions = [
    {
        question: "Is this dashboard connected to real business data?",
        answer: "No. This portfolio project uses illustrative sample data throughout and does not connect to a business account.",
    },
    {
        question: "Can I search and filter transactions?",
        answer: "Yes. Open Transactions to search the sample records, filter them by payment status, and move through the results with pagination.",
    },
    {
        question: "Do workspace settings persist after I leave?",
        answer: "No. The settings page demonstrates the interface only. Preferences are kept in the page state for the current visit.",
    },
    {
        question: "Can I print a report?",
        answer: "The Reports page opens your browser's print dialog so you can print or save the sample report as a PDF.",
    },
];

export default function HelpPage() {
    return (
        <>
            <header className="mb-4">
                <div className="small text-secondary mb-2">SUPPORT</div>
                <h1 className="h2 fw-bold mb-2">Help center</h1>
                <p className="text-secondary mb-0">
                    Find a quick answer about using the Northstar dashboard demo.
                </p>
            </header>
            <div className="row g-4">
                <div className="col-12 col-xl-8">
                    <section
                        className="card border-0 shadow-sm rounded-4"
                        aria-labelledby="help-faq-title"
                    >
                        <div className="card-body p-3 p-md-4">
                            <h2 id="help-faq-title" className="h5 fw-bold mb-3">
                                Frequently asked questions
                            </h2>
                            <div className="accordion" id="dashboardHelpAccordion">
                                {questions.map((item, index) => (
                                    <div className="accordion-item" key={item.question}>
                                        <h3 className="accordion-header">
                                            <button
                                                className={`accordion-button ${index ? "collapsed" : ""}`}
                                                type="button"
                                                data-bs-toggle="collapse"
                                                data-bs-target={`#help-answer-${index}`}
                                                aria-expanded={index === 0}
                                                aria-controls={`help-answer-${index}`}
                                            >
                                                {item.question}
                                            </button>
                                        </h3>
                                        <div
                                            id={`help-answer-${index}`}
                                            className={`accordion-collapse collapse ${index === 0 ? "show" : ""}`}
                                            data-bs-parent="#dashboardHelpAccordion"
                                        >
                                            <div className="accordion-body text-secondary">
                                                {item.answer}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                </div>
                <div className="col-12 col-xl-4">
                    <section
                        className="card border-0 shadow-sm rounded-4 h-100"
                        aria-labelledby="help-links-title"
                    >
                        <div className="card-body p-4">
                            <h2 id="help-links-title" className="h5 fw-bold mb-3">
                                Quick links
                            </h2>
                            <p className="small text-secondary">
                                Jump straight to a dashboard area.
                            </p>
                            <div className="d-grid gap-2">
                                <Link
                                    className="btn btn-outline-primary text-start"
                                    to="/transactions"
                                >
                                    <i className="bi bi-receipt me-2" aria-hidden="true" />
                                    Review transactions
                                </Link>
                                <Link
                                    className="btn btn-outline-primary text-start"
                                    to="/analytics"
                                >
                                    <i className="bi bi-bar-chart-line me-2" aria-hidden="true" />
                                    Explore analytics
                                </Link>
                                <Link className="btn btn-outline-primary text-start" to="/settings">
                                    <i className="bi bi-gear me-2" aria-hidden="true" />
                                    Open settings
                                </Link>
                            </div>
                            <div className="alert alert-light border mt-4 mb-0 small">
                                This is a frontend demonstration. No support service or account data
                                is connected.
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </>
    );
}
