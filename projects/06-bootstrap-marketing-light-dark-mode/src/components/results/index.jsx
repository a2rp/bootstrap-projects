import { marketingData } from "../../data/marketingData.js";
import SectionHeading from "../sectionHeading/index.jsx";

function Results() {
    const { results } = marketingData;

    return (
        <section
            className="bg-body-tertiary border-top border-bottom py-5 py-lg-6"
            id="how-it-works"
            aria-labelledby="results-title"
        >
            <div className="container">
                <div className="row align-items-center g-3 g-lg-5">
                    <div className="col-lg-5">
                        <SectionHeading
                            eyebrow={results.eyebrow}
                            title={results.title}
                            description={results.description}
                            titleId="results-title"
                            className="mb-0"
                        />
                        <div className="d-flex align-items-center gap-3 mt-4">
                            <span
                                className="d-inline-flex align-items-center justify-content-center rounded-circle bg-primary text-white p-3"
                                aria-hidden="true"
                            >
                                <i className="bi bi-arrow-repeat fs-4" />
                            </span>
                            <p className="small text-body-secondary mb-0">
                                A repeatable routine that leaves room for real work.
                            </p>
                        </div>
                    </div>
                    <div className="col-lg-7">
                        <ol className="list-unstyled mb-0">
                            {results.steps.map((step, index) => (
                                <li
                                    className={`d-flex gap-3 gap-md-4 ${index < results.steps.length - 1 ? "pb-4 mb-4 border-bottom" : ""}`}
                                    key={step.number}
                                >
                                    <span className="h3 fw-semibold text-primary mb-0">
                                        {step.number}
                                    </span>
                                    <div>
                                        <h3 className="h4 fw-semibold mb-2">{step.title}</h3>
                                        <p className="text-body-secondary mb-0">
                                            {step.description}
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Results;
