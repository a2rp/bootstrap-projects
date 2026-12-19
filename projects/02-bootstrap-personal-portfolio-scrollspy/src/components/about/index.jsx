import portfolioData from "../../data/portfolioData.js";
import SectionHeading from "../sectionHeading/index.jsx";

const About = () => {
    const { profile } = portfolioData;

    return (
        <section id="about" className="container py-5" aria-labelledby="about-title">
            <SectionHeading
                eyebrow="About me"
                title="A little about my work"
                description={profile.introduction}
            />
            <div className="row g-4 align-items-start">
                <div className="col-12 col-lg-7">
                    <h3 className="h4 fw-semibold mb-3" id="about-title">
                        {profile.role} based in {profile.location}
                    </h3>
                    <p className="text-body-secondary mb-3">
                        I work across the frontend and backend to create responsive web
                        applications. My current portfolio highlights selected work and
                        the technologies I use to build practical projects.
                    </p>
                    <p className="text-body-secondary mb-0">
                        My education includes a Bachelor of Computer Applications and a
                        Master of Computer Applications from Birla Institute of
                        Technology, Mesra.
                    </p>
                </div>
                <div className="col-12 col-lg-5">
                    <ul className="list-group list-group-flush">
                        <li className="list-group-item bg-transparent px-0">
                            <i className="bi bi-window-stack text-primary me-2" aria-hidden="true" />
                            Responsive full-stack web applications
                        </li>
                        <li className="list-group-item bg-transparent px-0">
                            <i className="bi bi-code-slash text-primary me-2" aria-hidden="true" />
                            MERN stack development
                        </li>
                        <li className="list-group-item bg-transparent px-0">
                            <i className="bi bi-lightbulb text-primary me-2" aria-hidden="true" />
                            Based in {profile.location}
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default About;
