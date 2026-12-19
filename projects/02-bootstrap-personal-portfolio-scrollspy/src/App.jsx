import styles from "./App.module.css";
import { portfolioData } from "./data/portfolioData.js";
import { useScrollSpy } from "./hooks/useScrollSpy.js";
import Navigation from "./components/navigation/index.jsx";

const App = () => {
    useScrollSpy("#portfolio-navigation");

    return (
        <div className={styles.portfolioApp}>
            <Navigation
                profile={portfolioData.profile}
                items={portfolioData.navigation}
                styles={{
                    navigation: styles.navigation,
                    brandMark: styles.brandMark,
                    navLink: styles.navLink,
                }}
            />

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
                                    {portfolioData.profile.role}
                                </p>
                                <h1 className={`display-2 fw-bold ${styles.heroTitle}`} id="home-title">
                                    Hello, I&apos;m {portfolioData.profile.name}.
                                </h1>
                                <p className={`lead mt-4 ${styles.heroLead}`}>
                                    {portfolioData.profile.introduction}
                                </p>
                                <a className={`btn btn-lg mt-3 ${styles.primaryAction}`} href="#projects">
                                    Explore my work
                                    <i className="bi bi-arrow-down-right ms-2" aria-hidden="true" />
                                </a>
                            </div>
                            <div className={`col-lg-5 text-center ${styles.heroVisual}`}>
                                <img
                                    className={`img-fluid rounded-circle ${styles.profileImage}`}
                                    src={portfolioData.profile.image}
                                    alt={`Portrait of ${portfolioData.profile.name}`}
                                    width="360"
                                    height="360"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {portfolioData.sections.map(({ id, number, eyebrow, title, description }) => (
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
