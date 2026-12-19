import portfolioData from "../../data/portfolioData.js";
import SectionHeading from "../sectionHeading/index.jsx";

const Experience = () => {
    const timelineEntries = [
        ...portfolioData.experience.map((entry) => ({
            ...entry,
            type: "Experience",
        })),
        ...portfolioData.education.map((entry) => ({
            ...entry,
            type: "Education",
        })),
    ];

    return (
        <section
            id="experience"
            className="container py-5"
            aria-label="Experience and education"
        >
            <SectionHeading
                eyebrow="Background"
                title="Experience and education"
                description="A timeline of professional experience and education."
            />
            {timelineEntries.length > 0 ? (
                <div className="row g-4">
                    {timelineEntries.map((entry) => (
                        <div className="col-12 col-md-6" key={`${entry.type}-${entry.title}`}>
                            <article className="border-start border-3 border-primary ps-4 py-2 h-100">
                                <span className="badge text-bg-primary mb-3">
                                    {entry.type}
                                </span>
                                <h3 className="h4 fw-semibold">{entry.title}</h3>
                                <p className="text-body-secondary mb-2">
                                    {entry.organization} {entry.period && `| ${entry.period}`}
                                </p>
                                {entry.description && <p>{entry.description}</p>}
                            </article>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="alert alert-light border mb-0" role="status">
                    Experience and education details have not been added yet.
                </div>
            )}
        </section>
    );
};

export default Experience;
