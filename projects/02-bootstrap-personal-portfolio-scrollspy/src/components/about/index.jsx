import SectionHeading from "../sectionHeading/index.jsx";

const About = () => {
    return (
        <section id="about" className="container py-5" aria-labelledby="about-title">
            <SectionHeading
                eyebrow="About me"
                title="A little about my work"
                description="I enjoy turning ideas into clear, responsive web experiences."
            />
            <div className="row g-4 align-items-start">
                <div className="col-12 col-lg-7">
                    <h3 className="h4 fw-semibold mb-3" id="about-title">
                        Building by learning and learning by building
                    </h3>
                    <p className="text-body-secondary mb-3">
                        I am a frontend developer who enjoys creating interfaces that are
                        useful, responsive, and easy to navigate. I work with React and
                        modern web tools to turn ideas into working projects.
                    </p>
                    <p className="text-body-secondary mb-0">
                        This portfolio brings together selected work and the technologies
                        I use while continuing to learn through practical projects.
                    </p>
                </div>
                <div className="col-12 col-lg-5">
                    <ul className="list-group list-group-flush">
                        <li className="list-group-item bg-transparent px-0">
                            <i className="bi bi-window-stack text-primary me-2" aria-hidden="true" />
                            Responsive interface development
                        </li>
                        <li className="list-group-item bg-transparent px-0">
                            <i className="bi bi-code-slash text-primary me-2" aria-hidden="true" />
                            Reusable React components
                        </li>
                        <li className="list-group-item bg-transparent px-0">
                            <i className="bi bi-lightbulb text-primary me-2" aria-hidden="true" />
                            Learning through hands-on projects
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default About;
