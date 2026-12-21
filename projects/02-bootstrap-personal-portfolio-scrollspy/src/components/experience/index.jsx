import portfolioData from "../../data/portfolioData.js";
import SectionHeading from "../sectionHeading/index.jsx";

const Experience = () => {
    return (
        <section id="experience" className="container py-5" aria-label="Education and credentials">
            <SectionHeading
                eyebrow="Background"
                title="Education, certification, and languages"
                description="Academic foundations, professional learning, and the languages I use to communicate."
            />
            <div className="row g-4">
                {portfolioData.education.map((entry) => (
                    <div className="col-12 col-lg-6" key={entry.title}>
                        <article className="card border-0 shadow-sm h-100">
                            <div className="card-body p-4">
                                <span className="badge text-bg-primary mb-3">Education</span>
                                <h3 className="h4 card-title fw-semibold">{entry.title}</h3>
                                <p className="text-body-secondary mb-2">
                                    {entry.organization} {entry.period && `| ${entry.period}`}
                                </p>
                                {entry.description && (
                                    <p className="card-text mb-0">{entry.description}</p>
                                )}
                            </div>
                        </article>
                    </div>
                ))}
                <div className="col-12 col-lg-6">
                    <article className="card border-0 shadow-sm h-100">
                        <div className="card-body p-4">
                            <h3 className="h5 fw-semibold mb-3">Certification</h3>
                            {portfolioData.certifications.map((certification) => (
                                <div
                                    className="border-start border-3 border-primary ps-3"
                                    key={certification.name}
                                >
                                    <h4 className="h6 fw-semibold mb-1">{certification.name}</h4>
                                    <p className="text-body-secondary mb-0">
                                        {certification.organization} | {certification.period}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </article>
                </div>
                <div className="col-12 col-lg-6">
                    <article className="card border-0 shadow-sm h-100">
                        <div className="card-body p-4">
                            <h3 className="h5 fw-semibold mb-3">Languages</h3>
                            <ul className="list-group list-group-flush">
                                {portfolioData.languages.map((language) => (
                                    <li
                                        className="list-group-item px-0 d-flex flex-column flex-sm-row justify-content-between gap-1"
                                        key={language.name}
                                    >
                                        <span className="fw-semibold">{language.name}</span>
                                        <span className="text-body-secondary">
                                            {language.proficiency}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    );
};

export default Experience;
