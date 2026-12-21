import { useMemo, useState } from "react";
import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiGrid,
    FiLayers,
    FiMessageSquare,
    FiMousePointer,
    FiNavigation,
    FiShield,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import { bootstrapSections } from "../../data/bootstrapSections.js";
import styles from "./styles.module.css";

const groups = [
    { id: "all", label: "All components", icon: FiGrid },
    { id: "content", label: "Content and layout", icon: FiLayers },
    { id: "navigation", label: "Navigation", icon: FiNavigation },
    { id: "feedback", label: "Feedback and overlays", icon: FiMessageSquare },
    { id: "actions", label: "Actions and status", icon: FiMousePointer },
];

const componentDetails = {
    accordion: {
        group: "content",
        summary: "Show and hide related content panels in a compact vertical list.",
    },
    alerts: {
        group: "feedback",
        summary: "Present contextual messages for success, warnings, errors, and updates.",
    },
    badge: {
        group: "actions",
        summary: "Add a compact count, label, or status marker to nearby content.",
    },
    breadcrumb: {
        group: "navigation",
        summary: "Show the current page location within a hierarchy of links.",
    },
    buttons: {
        group: "actions",
        summary: "Create clear actions with variants, sizes, and interactive states.",
    },
    "button-group": {
        group: "actions",
        summary: "Present related actions together as one connected control group.",
    },
    card: {
        group: "content",
        summary: "Compose flexible content containers with media, text, and actions.",
    },
    carousel: {
        group: "content",
        summary: "Cycle through slides, images, or panels with accessible controls.",
    },
    "close-button": {
        group: "actions",
        summary: "Provide a consistent dismiss control for alerts and overlays.",
    },
    collapse: {
        group: "content",
        summary: "Toggle content visibility to keep longer pages organized.",
    },
    dropdowns: {
        group: "content",
        summary: "Reveal contextual menus and actions from a compact trigger.",
    },
    "list-group": {
        group: "content",
        summary: "Display related items, links, and selectable rows in a clear list.",
    },
    modal: {
        group: "feedback",
        summary: "Focus attention on a dialog that sits above the current page.",
    },
    navbar: {
        group: "navigation",
        summary: "Build responsive site navigation that adapts to available space.",
    },
    "navs-and-tabs": {
        group: "navigation",
        summary: "Organize related views with navigation links or tab-like controls.",
    },
    offcanvas: {
        group: "feedback",
        summary: "Reveal a side panel for navigation, filters, or supporting content.",
    },
    pagination: {
        group: "navigation",
        summary: "Let people move through pages of results or long content.",
    },
    placeholders: {
        group: "feedback",
        summary: "Reserve space with loading placeholders while content is pending.",
    },
    popovers: {
        group: "feedback",
        summary: "Show richer contextual information near a focused trigger.",
    },
    progress: { group: "feedback", summary: "Communicate progress with a labeled visual measure." },
    scrollspy: {
        group: "navigation",
        summary: "Keep navigation state in sync with the section currently in view.",
    },
    spinners: {
        group: "feedback",
        summary: "Indicate that a task or requested content is still loading.",
    },
    toasts: {
        group: "feedback",
        summary: "Show brief status notifications without interrupting the current task.",
    },
    tooltips: {
        group: "feedback",
        summary: "Add a short contextual hint to an interactive element.",
    },
};

const groupLabels = Object.fromEntries(
    groups.filter((group) => group.id !== "all").map((group) => [group.id, group.label]),
);

const Page = () => {
    const section = bootstrapSections.find((item) => item.slug === "components");
    const [activeFilter, setActiveFilter] = useState("all");
    const components = useMemo(
        () =>
            section.items.map((item, index) => ({
                ...item,
                number: String(index + 1).padStart(2, "0"),
                ...componentDetails[item.slug],
            })),
        [section.items],
    );
    const visibleComponents =
        activeFilter === "all"
            ? components
            : components.filter((item) => item.group === activeFilter);

    return (
        <main className={styles.page}>
            <div className={styles.shell}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Components</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.kicker}>
                            <FiLayers aria-hidden="true" /> BOOTSTRAP TOOLKIT / COMPONENTS
                        </p>
                        <h1>Interface building blocks, ready to compose.</h1>
                        <p className={styles.heroSummary}>
                            Explore Bootstrap's reusable interface components, from navigation and
                            content patterns to feedback and overlays. Learn what each piece does,
                            how it behaves, and when it fits your interface.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryButton} href="#component-library">
                                Browse the components <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                className={styles.textButton}
                                href="https://getbootstrap.com/docs/5.3/components/accordion/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official component docs <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                        <div className={styles.heroStats}>
                            <span>
                                <b>{components.length}</b> components
                            </span>
                            <i />
                            <span>
                                <b>4</b> useful groups
                            </span>
                            <i />
                            <span>
                                <b>1</b> shared design system
                            </span>
                        </div>
                    </div>
                    <div
                        className={styles.heroArt}
                        aria-label="An interface assembled from Bootstrap components"
                    >
                        <div className={styles.artTop}>
                            <span>
                                <i /> COMPONENT COMPOSITION
                            </span>
                            <b>UI / 01</b>
                        </div>
                        <div className={styles.mockWindow}>
                            <div className={styles.mockNav}>
                                <b>Fieldnotes</b>
                                <span>Explore</span>
                                <span>Guides</span>
                                <i>Join</i>
                            </div>
                            <div className={styles.mockBody}>
                                <div className={styles.mockIntro}>
                                    <small>COMPONENTS IN CONTEXT</small>
                                    <b>Build a clear interface.</b>
                                    <span>Start with content, choose the right controls.</span>
                                    <div>
                                        <i />
                                        <i />
                                    </div>
                                </div>
                                <div className={styles.mockRow}>
                                    <div>
                                        <FiGrid aria-hidden="true" />
                                        <b>Organize</b>
                                        <span>Cards and lists</span>
                                    </div>
                                    <div>
                                        <FiMessageSquare aria-hidden="true" />
                                        <b>Respond</b>
                                        <span>Alerts and toasts</span>
                                    </div>
                                </div>
                                <div className={styles.mockNotice}>
                                    <FiCheck aria-hidden="true" />
                                    <span>Changes saved</span>
                                    <i />
                                </div>
                            </div>
                        </div>
                        <div className={styles.artCaption}>
                            <FiCode aria-hidden="true" />
                            <span>Choose a component for the job, then compose.</span>
                        </div>
                    </div>
                </header>

                <section className={styles.intro}>
                    <div>
                        <p className={styles.sectionLabel}>WHAT COMPONENTS DO</p>
                        <h2>Use a familiar pattern to solve a specific interface need.</h2>
                    </div>
                    <p>
                        Bootstrap components pair class-based styling with reusable markup. Some are
                        visual building blocks; interactive components also need Bootstrap's
                        JavaScript. Check each lesson for its structure, options, and behavior.
                    </p>
                </section>

                <section className={styles.library} id="component-library">
                    <div className={styles.libraryHeading}>
                        <div>
                            <p className={styles.sectionLabel}>01 / COMPONENT LIBRARY</p>
                            <h2>Find a component by the job it does.</h2>
                        </div>
                        <span className={styles.count}>
                            <b>{visibleComponents.length}</b> shown
                        </span>
                    </div>
                    <div
                        className={styles.filters}
                        role="group"
                        aria-label="Filter components by purpose"
                    >
                        {groups.map(({ id, label, icon: Icon }) => (
                            <button
                                aria-pressed={activeFilter === id}
                                className={activeFilter === id ? styles.filterActive : ""}
                                key={id}
                                onClick={() => setActiveFilter(id)}
                                type="button"
                            >
                                <Icon aria-hidden="true" />
                                <span>{label}</span>
                            </button>
                        ))}
                    </div>
                    <div className={styles.componentGrid}>
                        {visibleComponents.map((item) => (
                            <NavLink className={styles.componentCard} key={item.slug} to={item.to}>
                                <span className={styles.cardTop}>
                                    <span>{item.number}</span>
                                    <FiArrowRight aria-hidden="true" />
                                </span>
                                <span className={styles.cardGroup}>{groupLabels[item.group]}</span>
                                <b>{item.label}</b>
                                <span className={styles.cardSummary}>{item.summary}</span>
                                <span className={styles.cardAction}>
                                    Open lesson <FiArrowRight aria-hidden="true" />
                                </span>
                            </NavLink>
                        ))}
                    </div>
                </section>

                <section className={styles.chooser}>
                    <div className={styles.chooserIntro}>
                        <p className={styles.sectionLabel}>02 / CHOOSE BY NEED</p>
                        <h2>Start with the interaction or information you need to present.</h2>
                        <p>
                            Bootstrap includes many components. A clear interface usually needs only
                            the ones that support its content and tasks.
                        </p>
                    </div>
                    <div className={styles.chooserList}>
                        <article>
                            <span>01</span>
                            <div>
                                <b>Show a message</b>
                                <p>
                                    Use an alert for an in-page status, or a toast for a brief
                                    notification.
                                </p>
                            </div>
                            <FiMessageSquare aria-hidden="true" />
                        </article>
                        <article>
                            <span>02</span>
                            <div>
                                <b>Reveal supporting content</b>
                                <p>
                                    Choose collapse for inline content, a modal for a focused
                                    dialog, or offcanvas for a side panel.
                                </p>
                            </div>
                            <FiLayers aria-hidden="true" />
                        </article>
                        <article>
                            <span>03</span>
                            <div>
                                <b>Help people move around</b>
                                <p>
                                    Use a navbar for site navigation, pagination for result pages,
                                    and breadcrumbs for hierarchy.
                                </p>
                            </div>
                            <FiNavigation aria-hidden="true" />
                        </article>
                        <article>
                            <span>04</span>
                            <div>
                                <b>Show a task state</b>
                                <p>
                                    Use progress for measurable completion and a spinner or
                                    placeholder while content loads.
                                </p>
                            </div>
                            <FiShield aria-hidden="true" />
                        </article>
                    </div>
                </section>

                <section className={styles.usage}>
                    <div className={styles.usageTitle}>
                        <span>
                            <FiCheck aria-hidden="true" />
                        </span>
                        <div>
                            <p className={styles.sectionLabel}>03 / BEFORE YOU ADD ONE</p>
                            <h2>Use components with intent.</h2>
                        </div>
                    </div>
                    <div className={styles.usageGrid}>
                        <p>
                            <b>Check the behavior.</b> If a component opens, dismisses, or changes
                            content, confirm the Bootstrap JavaScript bundle or required plugin is
                            loaded.
                        </p>
                        <p>
                            <b>Keep interaction accessible.</b> Use appropriate labels and states,
                            preserve keyboard operation, and test focus and contrast.
                        </p>
                        <p>
                            <b>Fit it to the project.</b> Match copy, color, and layout to the task.
                            Bootstrap gives you a base pattern, not a finished product design.
                        </p>
                    </div>
                </section>

                <nav className={styles.nextNavigation} aria-label="Components section navigation">
                    <NavLink to="/forms">
                        <span>
                            <small>RELATED SECTION</small>
                            <b>Forms</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                    <a
                        href="https://getbootstrap.com/docs/5.3/components/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <span>
                            <small>OFFICIAL REFERENCE</small>
                            <b>Bootstrap components</b>
                        </span>
                        <FiExternalLink aria-hidden="true" />
                    </a>
                </nav>
            </div>
        </main>
    );
};

export default Page;
