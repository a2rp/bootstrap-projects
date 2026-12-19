import styles from "./App.module.css";
import { portfolioData } from "./data/portfolioData.js";
import { useScrollSpy } from "./hooks/useScrollSpy.js";
import Navigation from "./components/navigation/index.jsx";
import Hero from "./components/hero/index.jsx";

const App = () => {
    useScrollSpy("#portfolio-navigation");

    return (
        <div className={styles.portfolioApp}>
            <Navigation
                profile={portfolioData.profile}
                items={portfolioData.navigation}
            />

            <main>
                <Hero
                    profile={portfolioData.profile}
                    styles={{
                        hero: styles.hero,
                        content: styles.heroContent,
                        eyebrow: styles.eyebrow,
                        title: styles.heroTitle,
                        introduction: styles.heroLead,
                        action: styles.primaryAction,
                        visual: styles.heroVisual,
                        profileImage: styles.profileImage,
                    }}
                />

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
