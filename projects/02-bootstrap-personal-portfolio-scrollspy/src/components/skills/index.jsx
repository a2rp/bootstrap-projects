import portfolioData from "../../data/portfolioData.js";
import SectionHeading from "../sectionHeading/index.jsx";

const Skills = () => {
    return (
        <section id="skills" className="container py-5" aria-label="Skills">
            <SectionHeading
                eyebrow="Skills"
                title="Skills across the stack"
                description="A practical toolkit for building interfaces, connecting APIs, and working with application data."
            />
            <div className="row g-4">
                {portfolioData.skills.map((group) => (
                    <div className="col-12 col-md-6 col-xl-3" key={group.category}>
                        <article className="card border-0 shadow-sm h-100">
                            <div className="card-body p-4">
                                <h3 className="h5 card-title fw-semibold mb-3">
                                    {group.category}
                                </h3>
                                <p className="card-text text-body-secondary mb-3">
                                    {group.description}
                                </p>
                                <ul className="list-unstyled d-flex flex-wrap gap-2 mb-0">
                                    {group.items.map((skill) => (
                                        <li key={skill}>
                                            <span className="badge rounded-pill text-bg-light border">
                                                {skill}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </article>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Skills;
