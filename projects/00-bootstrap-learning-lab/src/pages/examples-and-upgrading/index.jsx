import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiGrid,
    FiLayers,
    FiRefreshCw,
    FiShield,
    FiZap,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const exampleGroups = [
    {
        number: "01",
        title: "Start a project",
        text: "Choose a setup that matches your tooling, then add Bootstrap without extra complexity.",
        tags: ["CDN", "Vite", "Sass", "React"],
        icon: FiZap,
    },
    {
        number: "02",
        title: "Build a component",
        text: "Use focused snippets for common interface pieces and adapt their markup to your content.",
        tags: ["Headers", "Cards", "Forms", "Footers"],
        icon: FiGrid,
    },
    {
        number: "03",
        title: "Compose a page",
        text: "Study complete layouts to see how navigation, content, and responsive behavior fit together.",
        tags: ["Album", "Pricing", "Checkout", "Dashboard"],
        icon: FiLayers,
    },
];

const exampleKinds = [
    {
        label: "Snippets",
        detail: "Small patterns to copy, combine, and restyle.",
        items: [
            "Headers and heroes",
            "Sidebars and footers",
            "Dropdowns and list groups",
            "Modals, badges, and buttons",
        ],
    },
    {
        label: "Pages",
        detail: "Complete examples that demonstrate page structure.",
        items: [
            "Album and product pages",
            "Pricing and checkout",
            "Blog and dashboard",
            "Sign-in and sticky footers",
        ],
    },
    {
        label: "Setups",
        detail: "Starter configurations for different development workflows.",
        items: [
            "CDN and starter template",
            "Sass with JavaScript",
            "Vite, Parcel, and Webpack",
            "React and Vue integrations",
        ],
    },
];

const migrationSteps = [
    {
        number: "01",
        title: "Inventory the current app",
        text: "Record the Bootstrap version, custom Sass, component markup, plugins, and browser support before changing dependencies.",
    },
    {
        number: "02",
        title: "Read the version-specific guide",
        text: "Review breaking changes and removed APIs for every version between your current release and the target.",
    },
    {
        number: "03",
        title: "Update in small passes",
        text: "Upgrade dependencies, Sass imports, markup, and JavaScript behavior in reviewable changes. Avoid mixing unrelated redesigns into the migration.",
    },
    {
        number: "04",
        title: "Test the rendered interface",
        text: "Check responsive layouts, forms, interactive components, keyboard behavior, custom themes, and the production build.",
    },
];

const Page = () => {
    return (
        <main className={styles.page}>
            <div className={styles.shell}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Examples and upgrading</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.kicker}>
                            <FiLayers aria-hidden="true" /> BOOTSTRAP TOOLKIT / EXAMPLES
                        </p>
                        <h1>Learn from examples. Upgrade with confidence.</h1>
                        <p className={styles.heroSummary}>
                            Explore practical Bootstrap setups, reusable snippets, and complete page
                            patterns. Then learn a careful, version-by-version process for updating
                            an existing project.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryButton} href="#example-library">
                                Browse the example library <FiArrowDown aria-hidden="true" />
                            </a>
                            <NavLink
                                className={styles.textButton}
                                to="/examples-and-upgrading/migration-to-v5"
                            >
                                Plan a migration <FiArrowRight aria-hidden="true" />
                            </NavLink>
                        </div>
                        <div className={styles.heroFacts}>
                            <span>
                                <b>3</b> ways to learn
                            </span>
                            <i />
                            <span>
                                <b>4</b> migration passes
                            </span>
                            <i />
                            <span>
                                <b>1</b> official reference
                            </span>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="A Bootstrap page assembled from example patterns"
                    >
                        <div className={styles.visualBar}>
                            <span>
                                <i />
                                <i />
                                <i />
                            </span>
                            <b>bootstrap / patterns</b>
                            <span>RESPONSIVE</span>
                        </div>
                        <div className={styles.previewPage}>
                            <div className={styles.previewNav}>
                                <b>brand</b>
                                <span>Explore</span>
                                <span>Docs</span>
                                <span className={styles.previewButton}>Get started</span>
                            </div>
                            <div className={styles.previewHero}>
                                <small>EXAMPLE / HERO</small>
                                <b>Start with a useful pattern.</b>
                                <span>Learn the structure, then make it yours.</span>
                                <div>
                                    <i />
                                    <i />
                                    <i />
                                </div>
                            </div>
                            <div className={styles.previewCards}>
                                <div>
                                    <i />
                                    <b>Compose</b>
                                    <span>Combine familiar parts.</span>
                                </div>
                                <div>
                                    <i />
                                    <b>Adapt</b>
                                    <span>Fit the content and context.</span>
                                </div>
                                <div>
                                    <i />
                                    <b>Verify</b>
                                    <span>Check every screen size.</span>
                                </div>
                            </div>
                        </div>
                        <div className={styles.visualCaption}>
                            <FiCheck aria-hidden="true" />
                            <span>Pattern first. Project-specific polish next.</span>
                        </div>
                    </div>
                </header>

                <section className={styles.intro}>
                    <div>
                        <p className={styles.sectionLabel}>TWO PRACTICAL PATHS</p>
                        <h2>See how Bootstrap is used, then keep older code current.</h2>
                    </div>
                    <p>
                        Examples help you understand the shape of a working interface. Migration
                        guidance helps you update an existing one without guessing which classes,
                        Sass variables, or JavaScript behaviors changed.
                    </p>
                </section>

                <section
                    className={styles.learningGrid}
                    aria-label="Ways to learn from Bootstrap examples"
                >
                    {exampleGroups.map(({ number, title, text, tags, icon: Icon }) => (
                        <article className={styles.learningCard} key={number}>
                            <div className={styles.learningTop}>
                                <span>{number} / LEARNING MODE</span>
                                <Icon aria-hidden="true" />
                            </div>
                            <h3>{title}</h3>
                            <p>{text}</p>
                            <div className={styles.tagList}>
                                {tags.map((tag) => (
                                    <span key={tag}>{tag}</span>
                                ))}
                            </div>
                        </article>
                    ))}
                </section>

                <section className={styles.library} id="example-library">
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>01 / EXAMPLE LIBRARY</p>
                            <h2>Pick the example closest to your next task.</h2>
                        </div>
                        <a
                            href="https://getbootstrap.com/docs/5.3/examples/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Official examples <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                    <div className={styles.exampleGrid}>
                        {exampleKinds.map((kind, index) => (
                            <article className={styles.exampleCard} key={kind.label}>
                                <span className={styles.exampleNumber}>0{index + 1}</span>
                                <h3>{kind.label}</h3>
                                <p>{kind.detail}</p>
                                <ul>
                                    {kind.items.map((item) => (
                                        <li key={item}>
                                            <FiCheck aria-hidden="true" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        ))}
                    </div>
                    <div className={styles.noteStrip}>
                        <FiCode aria-hidden="true" />
                        <p>
                            <b>Use examples as a starting point.</b> Read the markup and
                            dependencies, keep only what your interface needs, and replace sample
                            content and styling with choices that suit your project.
                        </p>
                    </div>
                </section>

                <section className={styles.routeCards} aria-label="Detailed lessons">
                    <NavLink className={styles.routeCard} to="/examples-and-upgrading/examples">
                        <span className={styles.routeIcon}>
                            <FiGrid aria-hidden="true" />
                        </span>
                        <span className={styles.routeCopy}>
                            <small>LESSON 01</small>
                            <b>Bootstrap examples</b>
                            <span>Explore setup guides, snippets, and complete layouts.</span>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                    <NavLink
                        className={styles.routeCard}
                        to="/examples-and-upgrading/migration-to-v5"
                    >
                        <span className={styles.routeIcon}>
                            <FiRefreshCw aria-hidden="true" />
                        </span>
                        <span className={styles.routeCopy}>
                            <small>LESSON 02</small>
                            <b>Migration to v5</b>
                            <span>Review the migration process and changes by release.</span>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </section>

                <section className={styles.migration}>
                    <div className={styles.migrationIntro}>
                        <p className={styles.sectionLabel}>02 / UPGRADE METHOD</p>
                        <h2>Make version changes in a controlled sequence.</h2>
                        <p>
                            A migration guide explains what changed. Your app still needs its own
                            audit, implementation, and testing. Move one version at a time and
                            confirm the result at each stage.
                        </p>
                        <a
                            href="https://getbootstrap.com/docs/5.3/migration/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Read the official migration guide <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                    <ol className={styles.migrationList}>
                        {migrationSteps.map((step) => (
                            <li key={step.number}>
                                <span>{step.number}</span>
                                <div>
                                    <b>{step.title}</b>
                                    <p>{step.text}</p>
                                </div>
                                <FiCheck aria-hidden="true" />
                            </li>
                        ))}
                    </ol>
                </section>

                <section className={styles.versionPanel}>
                    <div className={styles.versionIcon}>
                        <FiShield aria-hidden="true" />
                    </div>
                    <div>
                        <p className={styles.sectionLabel}>A SAFE UPGRADE IS A TESTED UPGRADE</p>
                        <h2>Do not treat a version change as a search-and-replace task.</h2>
                        <p>
                            Bootstrap releases can change component markup, Sass configuration,
                            dependencies, and JavaScript APIs. Keep a small checklist of the
                            patterns your app actually uses and verify each one after upgrading.
                        </p>
                    </div>
                    <div className={styles.versionChecklist}>
                        <span>
                            <FiCheck aria-hidden="true" /> Components and utilities
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Custom Sass and theme values
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Keyboard and responsive behavior
                        </span>
                    </div>
                </section>

                <nav
                    className={styles.nextNavigation}
                    aria-label="Examples and upgrading lesson navigation"
                >
                    <NavLink to="/examples-and-upgrading/examples">
                        <span>
                            <small>START LEARNING</small>
                            <b>Bootstrap examples</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                    <NavLink to="/examples-and-upgrading/migration-to-v5">
                        <span>
                            <small>KEEP A PROJECT CURRENT</small>
                            <b>Migration to v5</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </nav>
            </div>
        </main>
    );
};

export default Page;
