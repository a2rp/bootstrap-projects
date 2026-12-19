import portfolioData from "../../data/portfolioData.js";
import SectionHeading from "../sectionHeading/index.jsx";

const Skills = () => {
    return (
        <section id="skills" className="container py-5" aria-label="Skills">
            <SectionHeading
                eyebrow="Skills"
                title="Tools I work with"
                description="A selection of technologies I use to build and ship web projects."
            />
            <div className="row g-4">
                {portfolioData.skills.map((group) => (
                    <div className="col-12 col-md-6" key={group.category}>
                        <article className="card border-0 shadow-sm h-100">
                            <div className="card-body p-4">
                                <h3 className="h5 card-title fw-semibold mb-3">
                                    {group.category}
                                </h3>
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
