import {
    FiArrowDown,
    FiArrowRight,
    FiBookOpen,
    FiCode,
    FiCompass,
    FiEdit3,
    FiExternalLink,
    FiFileText,
    FiGrid,
    FiLayers,
    FiLifeBuoy,
    FiSliders,
    FiTool,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import { bootstrapSections } from "../../data/bootstrapSections.js";
import styles from "./styles.module.css";

const sectionIcons = {
    "getting-started": FiCompass,
    layout: FiGrid,
    content: FiFileText,
    forms: FiEdit3,
    components: FiLayers,
    helpers: FiLifeBuoy,
    utilities: FiTool,
    "customize-and-extend": FiSliders,
    "examples-and-upgrading": FiBookOpen,
};

const learningPath = [
    {
        number: "01",
        title: "Get the foundation right",
        text: "Set up Bootstrap, understand its files, and prepare a responsive page.",
        section: "getting-started",
        topic: "introduction",
        icon: FiCompass,
    },
    {
        number: "02",
        title: "Build the page structure",
        text: "Use containers, breakpoints, rows, columns, and gutters to shape a layout.",
        section: "layout",
        topic: "grid-system",
        icon: FiGrid,
    },
    {
        number: "03",
        title: "Add the right interface pieces",
        text: "Explore controls, navigation, content patterns, and responsive components.",
        section: "components",
        topic: "buttons",
        icon: FiLayers,
    },
];

const findTopic = (sectionSlug, topicSlug) => {
    const section = bootstrapSections.find((item) => item.slug === sectionSlug);
    return section?.items.find((item) => item.slug === topicSlug);
};

const Home = () => {
    const topicCount = bootstrapSections.reduce(
        (total, section) => total + section.items.length,
        0,
    );

    return (
        <article className={styles.page}>
            <div className={styles.shell}>
                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> A PRACTICAL BOOTSTRAP LEARNING SITE
                        </p>
                        <h1>Learn Bootstrap by building useful interfaces.</h1>
                        <p className={styles.heroText}>
                            Clear lessons, working examples, and small challenges help you
                            understand Bootstrap classes and choose the right pattern for the job.
                        </p>
                        <div className={styles.heroActions}>
                            <NavLink
                                className={styles.primaryAction}
                                to={
                                    findTopic("getting-started", "introduction")?.to ??
                                    "/getting-started"
                                }
                            >
                                Start with the introduction <FiArrowRight aria-hidden="true" />
                            </NavLink>
                            <a
                                href="https://getbootstrap.com/docs/5.3/"
                                rel="noreferrer"
                                target="_blank"
                            >
                                Official Bootstrap docs <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                        <div className={styles.heroFacts}>
                            <span>
                                <b>{bootstrapSections.length}</b> topic groups
                            </span>
                            <i aria-hidden="true" />
                            <span>
                                <b>{topicCount}</b> focused lessons
                            </span>
                            <i aria-hidden="true" />
                            <span>
                                <b>Build</b> as you learn
                            </span>
                        </div>
                    </div>

                    <div
                        aria-label="A responsive Bootstrap page built with a container, grid, and spacing utilities"
                        className={styles.heroVisual}
                    >
                        <div className={styles.visualTop}>
                            <span>
                                <i /> LEARN BY BUILDING
                            </span>
                            <b>BOOTSTRAP / 5.3</b>
                        </div>
                        <div className={styles.browserFrame}>
                            <div className={styles.browserBar}>
                                <span />
                                <span />
                                <span />
                                <small>your-interface.html</small>
                            </div>
                            <div className={styles.browserContent}>
                                <div className={styles.previewNav}>
                                    <b>Northstar</b>
                                    <span>Explore</span>
                                    <span>Guides</span>
                                    <i>Join</i>
                                </div>
                                <div className={styles.previewHero}>
                                    <small>RESPONSIVE BY DESIGN</small>
                                    <b>Start with a solid grid.</b>
                                    <span>Build clear pages from small, reusable pieces.</span>
                                    <i>
                                        Explore lessons <FiArrowRight aria-hidden="true" />
                                    </i>
                                </div>
                                <div className={styles.previewTiles}>
                                    <span>
                                        <FiGrid aria-hidden="true" />
                                        <b>Layout</b>
                                        <small>Structure</small>
                                    </span>
                                    <span>
                                        <FiEdit3 aria-hidden="true" />
                                        <b>Forms</b>
                                        <small>Input</small>
                                    </span>
                                    <span>
                                        <FiLayers aria-hidden="true" />
                                        <b>Components</b>
                                        <small>Patterns</small>
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className={styles.visualCaption}>
                            <FiCode aria-hidden="true" />
                            <span>MARKUP + UTILITY CLASSES + COMPONENTS</span>
                        </div>
                    </div>
                </header>

                <section className={styles.pathSection} id="learning-path">
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>A GOOD PLACE TO BEGIN</p>
                            <h2>Follow a simple path from setup to interface.</h2>
                        </div>
                        <p>
                            Learn the essentials first, then use the same ideas to build layouts and
                            compose components.
                        </p>
                    </div>
                    <div className={styles.pathGrid}>
                        {learningPath.map(({ number, title, text, section, topic, icon: Icon }) => {
                            const lesson = findTopic(section, topic);
                            return (
                                <NavLink
                                    className={styles.pathCard}
                                    key={number}
                                    to={lesson?.to ?? `/${section}`}
                                >
                                    <span className={styles.pathCardTop}>
                                        <span>{number}</span>
                                        <Icon aria-hidden="true" />
                                    </span>
                                    <b>{title}</b>
                                    <p>{text}</p>
                                    <span className={styles.cardLink}>
                                        Open lesson <FiArrowRight aria-hidden="true" />
                                    </span>
                                </NavLink>
                            );
                        })}
                    </div>
                </section>

                <section className={styles.topicsSection} id="topics">
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>EXPLORE THE TOOLKIT</p>
                            <h2>Choose a Bootstrap topic.</h2>
                        </div>
                        <p>
                            Each group opens into lessons with explanations, examples, and practice.
                        </p>
                    </div>
                    <div className={styles.topicGrid}>
                        {bootstrapSections.map((section, index) => {
                            const Icon = sectionIcons[section.slug] ?? FiBookOpen;
                            return (
                                <NavLink
                                    className={styles.topicCard}
                                    key={section.slug}
                                    to={section.to}
                                >
                                    <span className={styles.topicNumber}>
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                    <span className={styles.topicIcon}>
                                        <Icon aria-hidden="true" />
                                    </span>
                                    <span className={styles.topicText}>
                                        <b>{section.title}</b>
                                        <small>{section.items.length} lessons</small>
                                    </span>
                                    <FiArrowRight
                                        aria-hidden="true"
                                        className={styles.topicArrow}
                                    />
                                </NavLink>
                            );
                        })}
                    </div>
                </section>

                <section className={styles.methodSection}>
                    <div className={styles.methodIntro}>
                        <p className={styles.sectionLabel}>HOW TO USE THE LAB</p>
                        <h2>Understand the class, see it work, then try it yourself.</h2>
                        <p>
                            Lessons explain the purpose of a pattern and show the markup that
                            creates it. Interactive examples let you change a state and see the
                            result.
                        </p>
                        <NavLink to="/components">
                            Browse component lessons <FiArrowRight aria-hidden="true" />
                        </NavLink>
                    </div>
                    <div className={styles.methodList}>
                        <article>
                            <span>
                                <FiBookOpen aria-hidden="true" />
                            </span>
                            <div>
                                <b>Read the idea</b>
                                <p>
                                    Know what a Bootstrap class or component is for before adding
                                    it.
                                </p>
                            </div>
                        </article>
                        <article>
                            <span>
                                <FiCode aria-hidden="true" />
                            </span>
                            <div>
                                <b>Inspect the markup</b>
                                <p>
                                    See the structure, class names, and accessibility attributes
                                    together.
                                </p>
                            </div>
                        </article>
                        <article>
                            <span>
                                <FiArrowDown aria-hidden="true" />
                            </span>
                            <div>
                                <b>Practice the pattern</b>
                                <p>
                                    Use the included controls and challenges to check your
                                    understanding.
                                </p>
                            </div>
                        </article>
                    </div>
                </section>

                <section className={styles.startBanner}>
                    <span className={styles.startIcon}>
                        <FiCompass aria-hidden="true" />
                    </span>
                    <div>
                        <p className={styles.sectionLabel}>READY WHEN YOU ARE</p>
                        <h2>Start with the foundations.</h2>
                        <p>Learn how Bootstrap fits into a page, then build from there.</p>
                    </div>
                    <NavLink
                        to={findTopic("getting-started", "introduction")?.to ?? "/getting-started"}
                    >
                        Open the first lesson <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </section>
            </div>
        </article>
    );
};

export default Home;
