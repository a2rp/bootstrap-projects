import portfolioData from "../../data/portfolioData.js";
import SectionHeading from "../sectionHeading/index.jsx";

const Projects = () => {
    return (
        <section id="projects" className="container py-5" aria-label="Projects">
            <SectionHeading
                eyebrow="Selected work"
                title="Projects across my development journey"
                description="From current full-stack demos to earlier desktop and web applications, these projects show how my work has evolved across technologies and platforms."
            />
            <div className="row g-4">
                {portfolioData.projects.map((project) => (
                    <div className="col-12 col-md-6 col-xl-4" key={project.name}>
                        <article className="card border-0 shadow-sm h-100">
                            <div className="card-body d-flex flex-column p-4">
                                <p className="mb-3">
                                    <span className="badge text-bg-light border">
                                        <i className="bi bi-calendar3 me-2" aria-hidden="true" />
                                        {project.period}
                                    </span>
                                </p>
                                <h3 className="h4 card-title fw-semibold">{project.name}</h3>
                                <p className="card-text text-body-secondary">
                                    {project.description}
                                </p>
                                {project.technologies.length > 0 && (
                                    <ul className="list-unstyled d-flex flex-wrap gap-2 mb-4">
                                        {project.technologies.map((technology) => (
                                            <li key={technology}>
                                                <span className="badge rounded-pill text-bg-light border">
                                                    {technology}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                                {project.repository ? (
                                    <a
                                        className="btn btn-outline-primary mt-auto align-self-start"
                                        href={project.repository}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        View source
                                        <i
                                            className="bi bi-box-arrow-up-right ms-2"
                                            aria-hidden="true"
                                        />
                                    </a>
                                ) : (
                                    <p className="small text-body-secondary mt-auto mb-0">
                                        Project details are from my profile history.
                                    </p>
                                )}
                            </div>
                        </article>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Projects;
