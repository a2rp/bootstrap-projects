import portfolioData from "../../data/portfolioData.js";
import SectionHeading from "../sectionHeading/index.jsx";

const Projects = () => {
    return (
        <section id="projects" className="container py-5" aria-label="Projects">
            <SectionHeading
                eyebrow="Selected work"
                title="Projects I have built"
                description="A few practical projects that show what I have been learning and building."
            />
            <div className="row g-4">
                {portfolioData.projects.map((project) => (
                    <div className="col-12 col-lg-6" key={project.name}>
                        <article className="card border-0 shadow-sm h-100">
                            <div className="card-body d-flex flex-column p-4">
                                <h3 className="h4 card-title fw-semibold">
                                    {project.name}
                                </h3>
                                <p className="card-text text-body-secondary">
                                    {project.description}
                                </p>
                                <ul className="list-unstyled d-flex flex-wrap gap-2 mb-4">
                                    {project.technologies.map((technology) => (
                                        <li key={technology}>
                                            <span className="badge rounded-pill text-bg-light border">
                                                {technology}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                                <a
                                    className="btn btn-outline-primary mt-auto align-self-start"
                                    href={project.repository}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    View source
                                    <i className="bi bi-box-arrow-up-right ms-2" aria-hidden="true" />
                                </a>
                            </div>
                        </article>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Projects;
