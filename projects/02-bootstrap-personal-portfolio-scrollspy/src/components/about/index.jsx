import portfolioData from "../../data/portfolioData.js";
import SectionHeading from "../sectionHeading/index.jsx";

const About = () => {
    const { profile } = portfolioData;

    return (
        <section id="about" className="container py-5" aria-labelledby="about-title">
            <SectionHeading
                eyebrow="About me"
                title="From ideas to working applications"
                description={profile.about}
            />
            <div className="row g-4 align-items-start">
                <div className="col-12 col-lg-7">
                    <h3 className="h4 fw-semibold mb-3" id="about-title">
                        A full-stack perspective
                    </h3>
                    <p className="text-body-secondary mb-3">
                        As a {profile.role} based in {profile.location}, I enjoy working across the
                        parts of an application that make it useful: the interface people interact
                        with, the API that connects features, and the data that supports them.
                    </p>
                    <p className="text-body-secondary mb-0">
                        My project journey includes Java desktop software, database-backed tools, a
                        web portal, and current React and Node.js applications. This portfolio
                        brings those projects together and shows the technologies behind each one.
                    </p>
                </div>
                <div className="col-12 col-lg-5">
                    <article className="card border-0 shadow-sm h-100">
                        <div className="card-body p-4">
                            <h3 className="h5 fw-semibold mb-3">Areas I work across</h3>
                            <ul className="list-unstyled d-grid gap-3 mb-0">
                                <li>
                                    <i
                                        className="bi bi-window-stack text-primary me-2"
                                        aria-hidden="true"
                                    />
                                    Responsive interfaces with React and Bootstrap
                                </li>
                                <li>
                                    <i
                                        className="bi bi-diagram-3 text-primary me-2"
                                        aria-hidden="true"
                                    />
                                    Backend features and REST API workflows
                                </li>
                                <li>
                                    <i
                                        className="bi bi-database text-primary me-2"
                                        aria-hidden="true"
                                    />
                                    Applications backed by relational and document databases
                                </li>
                                <li>
                                    <i
                                        className="bi bi-tools text-primary me-2"
                                        aria-hidden="true"
                                    />
                                    Small projects that make a technology easy to explore
                                </li>
                            </ul>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    );
};

export default About;
