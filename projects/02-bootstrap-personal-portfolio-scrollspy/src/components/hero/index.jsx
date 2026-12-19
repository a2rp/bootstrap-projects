import portfolioData from "../../data/portfolioData.js";

const Hero = () => {
    const { profile } = portfolioData;

    return (
        <section
            id="home"
            className="container min-vh-100 d-flex align-items-center py-5"
            aria-labelledby="hero-title"
        >
            <div className="row align-items-center justify-content-center g-5 w-100">
                <div className="col-12 col-lg-7 order-2 order-lg-1">
                    <p className="text-uppercase text-primary fw-semibold mb-2">
                        Full-stack web development
                    </p>
                    <h1 className="display-2 fw-bold mb-3" id="hero-title">
                        Hi, I&apos;m {profile.name}.
                    </h1>
                    <p className="fs-3 fw-semibold mb-3">{profile.role}</p>
                    <p className="lead text-body-secondary mb-4">
                        {profile.introduction}
                    </p>
                    <p className="text-body-secondary mb-4">
                        From early Java desktop applications and database-backed tools to
                        modern React, TypeScript, and Node.js projects, my work reflects a
                        steady focus on practical full-stack development.
                    </p>
                    <p className="text-body-secondary mb-4">
                        <i className="bi bi-geo-alt me-2" aria-hidden="true" />
                        {profile.location}
                    </p>
                    <div className="d-flex flex-wrap gap-3">
                        <a className="btn btn-primary btn-lg" href="#projects">
                            View selected work
                            <i className="bi bi-arrow-down-right ms-2" aria-hidden="true" />
                        </a>
                        <a
                            className="btn btn-outline-secondary btn-lg"
                            href={profile.linkedin}
                            target="_blank"
                            rel="noreferrer"
                        >
                            <i className="bi bi-linkedin me-2" aria-hidden="true" />
                            Connect on LinkedIn
                        </a>
                        <a
                            className="btn btn-outline-secondary btn-lg"
                            href={profile.github}
                            target="_blank"
                            rel="noreferrer"
                        >
                            <i className="bi bi-github me-2" aria-hidden="true" />
                            GitHub
                        </a>
                    </div>
                </div>
                <div className="col-10 col-sm-8 col-md-6 col-lg-4 order-1 order-lg-2 text-center">
                    <img
                        className="img-fluid rounded-circle border border-4 border-light shadow"
                        src={profile.image}
                        alt={`${profile.name} portrait`}
                        width="360"
                        height="360"
                        fetchPriority="high"
                    />
                    <a
                        className="d-inline-block link-secondary mt-3"
                        href={profile.website}
                        target="_blank"
                        rel="noreferrer"
                    >
                        <i className="bi bi-globe2 me-2" aria-hidden="true" />
                        {profile.website.replace("https://www.", "")}
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
