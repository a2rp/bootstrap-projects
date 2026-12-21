import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiFileText,
    FiGrid,
    FiLayers,
    FiMonitor,
    FiSmartphone,
    FiTool,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const collections = [
    {
        id: "starter",
        label: "Start a project",
        eyebrow: "SETUP EXAMPLES",
        heading: "Get the foundation right first.",
        description:
            "Choose a starting point that fits your tools. The example should clarify how Bootstrap is installed and loaded, not add tools your project does not need.",
        cards: [
            {
                title: "Quick CDN page",
                detail: "Try Bootstrap in a plain HTML file with stylesheet and bundle script links.",
                tags: ["HTML", "CDN"],
            },
            {
                title: "Vite or another bundler",
                detail: "Import Bootstrap styles and JavaScript through your app's build entry.",
                tags: ["Vite", "Build"],
            },
            {
                title: "Sass build",
                detail: "Compile a custom stylesheet when you need variable overrides or selected Sass modules.",
                tags: ["Sass", "Theme"],
            },
            {
                title: "React integration",
                detail: "Compose Bootstrap classes in React and add a component library only if your app needs it.",
                tags: ["React", "Components"],
            },
        ],
    },
    {
        id: "snippets",
        label: "Study a component",
        eyebrow: "SNIPPET COLLECTION",
        heading: "Learn one pattern at a time.",
        description:
            "Small examples make it easier to see which classes create the layout, where responsive behavior comes from, and which elements need interaction or accessible labels.",
        cards: [
            {
                title: "Navigation and headers",
                detail: "Compare header structures, navbar layouts, and responsive navigation patterns.",
                tags: ["Nav", "Responsive"],
            },
            {
                title: "Content and features",
                detail: "Explore heroes, feature rows, cards, badges, and content groupings.",
                tags: ["Layout", "Content"],
            },
            {
                title: "Supporting patterns",
                detail: "Study sidebars, footers, dropdowns, list groups, and breadcrumbs.",
                tags: ["Structure", "Utility"],
            },
            {
                title: "Interactive pieces",
                detail: "Inspect modal, carousel, button, and other component examples alongside their scripts.",
                tags: ["JavaScript", "Events"],
            },
        ],
    },
    {
        id: "pages",
        label: "Explore a full page",
        eyebrow: "PAGE EXAMPLES",
        heading: "See the pieces working together.",
        description:
            "Complete examples show how a page's regions fit together. Trace the grid, spacing, typography, and component choices before adapting the design for your own content.",
        cards: [
            {
                title: "Album and product",
                detail: "Study image-led browsing pages, product details, and content grids.",
                tags: ["Grid", "Images"],
            },
            {
                title: "Pricing and checkout",
                detail: "Review plans, forms, summaries, and the visual hierarchy of a purchase flow.",
                tags: ["Forms", "Cards"],
            },
            {
                title: "Blog and dashboard",
                detail: "Explore article layouts, side navigation, data summaries, and dense page structure.",
                tags: ["Navigation", "Data"],
            },
            {
                title: "Cover and sign-in",
                detail: "Compare focused single-purpose layouts and sticky footer patterns.",
                tags: ["Layout", "Forms"],
            },
        ],
    },
];

const studySteps = [
    {
        number: "01",
        title: "Name the pattern",
        text: "Decide what you are learning: a grid, a component, a page region, or a complete layout.",
    },
    {
        number: "02",
        title: "Read the markup",
        text: "Map each visual region to its Bootstrap classes. Look for containers, rows, columns, spacing utilities, and component classes.",
    },
    {
        number: "03",
        title: "Check behavior",
        text: "Resize the viewport and test links, buttons, forms, keyboard focus, and any JavaScript-driven controls.",
    },
    {
        number: "04",
        title: "Adapt with purpose",
        text: "Use your own content, tune the design for the project, and remove scripts or styles the page does not use.",
    },
];

const Page = () => {
    const [activeCollection, setActiveCollection] = useState("starter");
    const active = collections.find((collection) => collection.id === activeCollection);

    return (
        <main className={styles.page}>
            <div className={styles.shell}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/examples-and-upgrading">Examples and upgrading</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Examples</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.kicker}>
                            <FiGrid aria-hidden="true" /> EXAMPLES / LEARN BY READING
                        </p>
                        <h1>From starter file to finished interface.</h1>
                        <p className={styles.heroSummary}>
                            Use Bootstrap examples to understand real markup, layout choices, and
                            component behavior. Start with one pattern, inspect how it works, then
                            adapt it to your own project.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryButton} href="#example-explorer">
                                Explore the examples <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                className={styles.textButton}
                                href="https://getbootstrap.com/docs/5.3/examples/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official examples <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                        <div className={styles.heroMeta}>
                            <span>
                                <b>01</b> choose a pattern
                            </span>
                            <i />
                            <span>
                                <b>02</b> understand the markup
                            </span>
                            <i />
                            <span>
                                <b>03</b> make it yours
                            </span>
                        </div>
                    </div>
                    <div
                        className={styles.heroArt}
                        aria-label="A responsive example changing from desktop to mobile"
                    >
                        <div className={styles.artHeader}>
                            <span>RESPONSIVE PREVIEW</span>
                            <span>BOOTSTRAP / GRID</span>
                        </div>
                        <div className={styles.devices}>
                            <div className={styles.desktop}>
                                <div className={styles.deviceTop}>
                                    <FiMonitor aria-hidden="true" />
                                    <span>wide screen</span>
                                    <i />
                                </div>
                                <div className={styles.desktopLayout}>
                                    <div className={styles.desktopSide}>
                                        <i />
                                        <i />
                                        <i />
                                    </div>
                                    <div className={styles.desktopContent}>
                                        <b>Three columns</b>
                                        <div>
                                            <i />
                                            <i />
                                            <i />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className={styles.phone}>
                                <div className={styles.phoneTop}>
                                    <span />
                                    <FiSmartphone aria-hidden="true" />
                                </div>
                                <b>One column</b>
                                <i />
                                <i />
                                <i />
                            </div>
                        </div>
                        <div className={styles.artCaption}>
                            <FiCheck aria-hidden="true" /> Same content, layout adapted to the
                            viewport
                        </div>
                    </div>
                </header>

                <section className={styles.intro}>
                    <div>
                        <p className={styles.sectionLabel}>A WORKING REFERENCE</p>
                        <h2>Examples teach the decisions behind the classes.</h2>
                    </div>
                    <p>
                        Do more than copy a screenshot. Follow the structure in the source, notice
                        how the page responds at different widths, and understand which Bootstrap
                        pieces are responsible for each result.
                    </p>
                </section>

                <section className={styles.explorer} id="example-explorer">
                    <div className={styles.explorerTop}>
                        <div>
                            <p className={styles.sectionLabel}>01 / EXAMPLE EXPLORER</p>
                            <h2>What are you trying to learn?</h2>
                        </div>
                        <span className={styles.sourceMark}>
                            <FiFileText aria-hidden="true" /> PATTERN LIBRARY
                        </span>
                    </div>
                    <div className={styles.tabs} role="group" aria-label="Choose an example type">
                        {collections.map((collection) => (
                            <button
                                aria-pressed={activeCollection === collection.id}
                                className={
                                    activeCollection === collection.id ? styles.activeTab : ""
                                }
                                key={collection.id}
                                onClick={() => setActiveCollection(collection.id)}
                                type="button"
                            >
                                {collection.label}
                                <FiArrowRight aria-hidden="true" />
                            </button>
                        ))}
                    </div>
                    <div className={styles.collectionIntro}>
                        <div>
                            <span>{active.eyebrow}</span>
                            <h3>{active.heading}</h3>
                        </div>
                        <p>{active.description}</p>
                    </div>
                    <div className={styles.exampleGrid}>
                        {active.cards.map((card, index) => (
                            <article className={styles.exampleCard} key={card.title}>
                                <span className={styles.cardNumber}>0{index + 1}</span>
                                <h4>{card.title}</h4>
                                <p>{card.detail}</p>
                                <div className={styles.tags}>
                                    {card.tags.map((tag) => (
                                        <span key={tag}>{tag}</span>
                                    ))}
                                </div>
                            </article>
                        ))}
                    </div>
                    <div className={styles.sourceTip}>
                        <FiCode aria-hidden="true" />
                        <p>
                            <b>Read the example source.</b> Class names show the layout; the HTML
                            explains its semantics; included scripts reveal which behavior depends
                            on Bootstrap JavaScript.
                        </p>
                    </div>
                </section>

                <section className={styles.catalog}>
                    <div className={styles.catalogHeading}>
                        <div>
                            <p className={styles.sectionLabel}>02 / WHAT TO LOOK FOR</p>
                            <h2>Inspect the page in layers.</h2>
                        </div>
                        <p>These checks work for a small snippet and for a full-page example.</p>
                    </div>
                    <div className={styles.layerGrid}>
                        <article>
                            <span>
                                <FiLayers aria-hidden="true" />
                            </span>
                            <small>01 / STRUCTURE</small>
                            <h3>HTML regions</h3>
                            <p>
                                Find the header, main content, sections, lists, forms, and footer.
                                Check whether the elements communicate their purpose.
                            </p>
                        </article>
                        <article>
                            <span>
                                <FiGrid aria-hidden="true" />
                            </span>
                            <small>02 / LAYOUT</small>
                            <h3>Containers and grid</h3>
                            <p>
                                Trace the container width, row and column relationships,
                                breakpoints, and spacing utilities.
                            </p>
                        </article>
                        <article>
                            <span>
                                <FiTool aria-hidden="true" />
                            </span>
                            <small>03 / COMPONENTS</small>
                            <h3>Classes and states</h3>
                            <p>
                                Identify component classes, modifiers, responsive variants,
                                interactive states, and custom styles.
                            </p>
                        </article>
                        <article>
                            <span>
                                <FiSmartphone aria-hidden="true" />
                            </span>
                            <small>04 / BEHAVIOR</small>
                            <h3>Viewport and input</h3>
                            <p>
                                Test narrow screens, keyboard access, focus visibility, form
                                feedback, and touch targets.
                            </p>
                        </article>
                    </div>
                </section>

                <section className={styles.studySection}>
                    <div className={styles.studyIntro}>
                        <p className={styles.sectionLabel}>03 / A REPEATABLE STUDY METHOD</p>
                        <h2>Turn a reference into understanding.</h2>
                        <p>
                            Keep the example useful as a learning tool. Trace a small area first,
                            explain the classes in your own words, and then change one thing at a
                            time.
                        </p>
                        <NavLink to="/layout/grid-system">
                            Review the grid system <FiArrowRight aria-hidden="true" />
                        </NavLink>
                    </div>
                    <ol>
                        {studySteps.map((step) => (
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

                <section className={styles.practice}>
                    <div>
                        <p className={styles.sectionLabel}>TRY THIS</p>
                        <h2>Rebuild one responsive feature row.</h2>
                        <p>
                            Choose a feature section from an example. Before coding, sketch its
                            desktop and mobile structure. Then identify the container, columns,
                            spacing, and any icons or images it uses.
                        </p>
                    </div>
                    <div className={styles.practiceResult}>
                        <span>CHECK YOUR RESULT</span>
                        <p>
                            <FiCheck aria-hidden="true" /> At a wide viewport, the features line up
                            as intended.
                        </p>
                        <p>
                            <FiCheck aria-hidden="true" /> At a narrow viewport, the content remains
                            readable without horizontal scrolling.
                        </p>
                        <p>
                            <FiCheck aria-hidden="true" /> Your text and spacing fit your own
                            product instead of the sample.
                        </p>
                    </div>
                </section>

                <nav className={styles.nextNavigation} aria-label="Examples lesson navigation">
                    <NavLink to="/examples-and-upgrading">
                        <FiArrowLeft aria-hidden="true" />
                        <span>
                            <small>BACK TO SECTION</small>
                            <b>Examples and upgrading</b>
                        </span>
                    </NavLink>
                    <NavLink to="/examples-and-upgrading/migration-to-v5">
                        <span>
                            <small>NEXT LESSON</small>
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
