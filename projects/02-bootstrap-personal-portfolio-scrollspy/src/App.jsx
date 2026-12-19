import { useEffect } from "react";
import ScrollSpy from "bootstrap/js/dist/scrollspy";
import styles from "./App.module.css";

const navigationItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
];

const portfolioSections = [
    {
        id: "about",
        number: "01",
        eyebrow: "A little introduction",
        title: "About me",
        description: "A short introduction and the kind of work I enjoy doing.",
    },
    {
        id: "skills",
        number: "02",
        eyebrow: "What I work with",
        title: "Skills",
        description: "The tools and technologies I use to bring ideas to life.",
    },
    {
        id: "projects",
        number: "03",
        eyebrow: "Selected work",
        title: "Projects",
        description: "A selection of projects, experiments, and things I have built.",
    },
    {
        id: "experience",
        number: "04",
        eyebrow: "My journey so far",
        title: "Experience",
        description: "A brief timeline of experience, learning, and milestones.",
    },
    {
        id: "contact",
        number: "05",
        eyebrow: "Have a project in mind?",
        title: "Let's connect",
        description: "Get in touch to discuss an idea or say hello.",
    },
];

const App = () => {
    useEffect(() => {
        const scrollSpy = new ScrollSpy(document.body, {
            target: "#portfolio-navigation",
            rootMargin: "0px 0px -25%",
        });

        return () => scrollSpy.dispose();
    }, []);

    return (
        <div className={styles.portfolioApp}>
            <nav
                id="portfolio-navigation"
                className={`navbar navbar-expand-lg navbar-dark sticky-top border-bottom ${styles.navigation}`}
                aria-label="Main navigation"
            >
                <div className="container">
                    <a className="navbar-brand fw-bold" href="#home">
                        <span className={styles.brandMark}>AR</span>
                        <span className="ms-2">Ashish Ranjan</span>
                    </a>
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#portfolio-menu"
                        aria-controls="portfolio-menu"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon" />
                    </button>
                    <div className="collapse navbar-collapse" id="portfolio-menu">
                        <ul className="navbar-nav ms-auto">
                            {navigationItems.map(({ id, label }) => (
                                <li className="nav-item" key={id}>
                                    <a className={`nav-link ${styles.navLink}`} href={`#${id}`}>
                                        {label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </nav>

            <main>
                <section
                    id="home"
                    className={`min-vh-100 d-flex align-items-center py-5 ${styles.hero}`}
                    aria-labelledby="home-title"
                >
                    <div className="container">
                        <div className="row align-items-center gy-5">
                            <div className={`col-lg-7 ${styles.heroContent}`}>
                                <p className={`text-uppercase fw-semibold small mb-3 ${styles.eyebrow}`}>
                                    Personal portfolio
                                </p>
                                <h1 className={`display-2 fw-bold ${styles.heroTitle}`} id="home-title">
                                    Hello, I&apos;m Ashish Ranjan.
                                </h1>
                                <p className={`lead mt-4 ${styles.heroLead}`}>
                                    A space for my work, skills, experience, and ideas.
                                </p>
                                <a className={`btn btn-lg mt-3 ${styles.primaryAction}`} href="#projects">
                                    Explore my work
                                    <i className="bi bi-arrow-down-right ms-2" aria-hidden="true" />
                                </a>
                            </div>
                            <div className={`col-lg-5 text-center ${styles.heroVisual}`}>
                                <img
                                    className={`img-fluid rounded-circle ${styles.profileImage}`}
                                    src="/profile.png"
                                    alt="Portrait of Ashish Ranjan"
                                    width="360"
                                    height="360"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {portfolioSections.map(({ id, number, eyebrow, title, description }) => (
                    <section
                        className={`py-5 ${styles.section}`}
                        id={id}
                        key={id}
                        aria-labelledby={`${id}-title`}
                    >
                        <div className={`container py-lg-5 ${styles.sectionContent}`}>
                            <div className="row">
                                <div className="col-lg-8">
                                    <p className={`text-uppercase fw-semibold small mb-2 ${styles.sectionEyebrow}`}>
                                        {number} / {eyebrow}
                                    </p>
                                    <h2 className={`display-5 fw-bold ${styles.sectionTitle}`} id={`${id}-title`}>
                                        {title}
                                    </h2>
                                    <p className={`lead mt-3 ${styles.sectionDescription}`}>{description}</p>
                                    <div className={`border rounded-4 p-4 mt-4 ${styles.sectionPlaceholder}`}>
                                        <p className="text-secondary mb-0">
                                            This section will be completed in the upcoming steps.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                ))}
            </main>
        </div>
    );
};

export default App;
