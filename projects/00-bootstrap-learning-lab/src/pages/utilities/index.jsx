import { useMemo, useState } from "react";
import {
    FiAlignLeft,
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiBox,
    FiCheck,
    FiCode,
    FiDroplet,
    FiExternalLink,
    FiEye,
    FiGrid,
    FiLayers,
    FiMove,
    FiSliders,
    FiType,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import { bootstrapSections } from "../../data/bootstrapSections.js";
import styles from "./styles.module.css";

const utilityDetails = {
    "utility-api": {
        group: "customize",
        focus: "GENERATE UTILITIES",
        summary: "Learn how Sass maps and the Utility API generate Bootstrap's utility classes.",
        icon: FiSliders,
    },
    background: {
        group: "appearance",
        focus: "SURFACE COLOR",
        summary: "Set background colors, gradients, opacity, and theme-aware body surfaces.",
        icon: FiDroplet,
    },
    borders: {
        group: "appearance",
        focus: "EDGES AND SHAPES",
        summary: "Add borders, choose their color, and adjust radius and width.",
        icon: FiBox,
    },
    colors: {
        group: "appearance",
        focus: "TEXT COLOR",
        summary: "Apply theme-aware text colors and emphasis without custom declarations.",
        icon: FiDroplet,
    },
    display: {
        group: "layout",
        focus: "SHOW OR HIDE",
        summary: "Change an element's display behavior, including at responsive breakpoints.",
        icon: FiLayers,
    },
    flex: {
        group: "layout",
        focus: "FLEX ALIGNMENT",
        summary: "Control flex direction, wrapping, alignment, and distribution with utilities.",
        icon: FiMove,
    },
    float: {
        group: "layout",
        focus: "FLOATS",
        summary: "Float content to a side and clear it where legacy layouts require floats.",
        icon: FiMove,
    },
    interactions: {
        group: "content",
        focus: "USER INPUT",
        summary: "Control text selection and pointer behavior with interaction utilities.",
        icon: FiAlignLeft,
    },
    link: {
        group: "content",
        focus: "LINK DECORATION",
        summary: "Style underline, opacity, and offset for links and link-like text.",
        icon: FiArrowRight,
    },
    "object-fit": {
        group: "content",
        focus: "MEDIA CROPPING",
        summary: "Control how images and videos fit inside a fixed-size frame.",
        icon: FiGrid,
    },
    opacity: {
        group: "appearance",
        focus: "TRANSPARENCY",
        summary: "Adjust the transparency of an entire element and everything inside it.",
        icon: FiDroplet,
    },
    overflow: {
        group: "layout",
        focus: "CONTENT BOUNDS",
        summary: "Set how content behaves when it exceeds an element's dimensions.",
        icon: FiMove,
    },
    position: {
        group: "layout",
        focus: "PLACEMENT",
        summary: "Place an element relative to its parent and tune its edges and offsets.",
        icon: FiMove,
    },
    shadows: {
        group: "appearance",
        focus: "DEPTH",
        summary: "Add subtle or pronounced box shadows to distinguish interface surfaces.",
        icon: FiBox,
    },
    sizing: {
        group: "layout",
        focus: "WIDTH AND HEIGHT",
        summary: "Set common width, height, and viewport-relative sizes with utility classes.",
        icon: FiGrid,
    },
    spacing: {
        group: "layout",
        focus: "MARGIN AND PADDING",
        summary: "Manage margin and padding with a consistent responsive spacing scale.",
        icon: FiMove,
    },
    text: {
        group: "content",
        focus: "TYPE AND FLOW",
        summary: "Set alignment, wrapping, weight, line height, and other text properties.",
        icon: FiType,
    },
    "vertical-alignment": {
        group: "layout",
        focus: "INLINE ALIGNMENT",
        summary: "Align inline, inline-block, and table-cell content along the vertical axis.",
        icon: FiAlignLeft,
    },
    visibility: {
        group: "layout",
        focus: "VISUAL VISIBILITY",
        summary: "Hide an element visually while preserving its layout space.",
        icon: FiEye,
    },
    "z-index": {
        group: "layout",
        focus: "STACKING ORDER",
        summary: "Adjust an element's stacking order within Bootstrap's layers.",
        icon: FiLayers,
    },
};

const filters = [
    { id: "all", label: "All utilities", icon: FiGrid },
    { id: "layout", label: "Layout", icon: FiMove },
    { id: "appearance", label: "Appearance", icon: FiDroplet },
    { id: "content", label: "Content", icon: FiType },
    { id: "customize", label: "Customization", icon: FiSliders },
];

const demos = [
    {
        id: "spacing",
        label: "Spacing",
        className: "p-3 gap-3",
        icon: FiMove,
        caption: "Consistent space between related items",
    },
    {
        id: "display",
        label: "Display",
        className: "d-flex align-items-center",
        icon: FiLayers,
        caption: "Arrange content with a flex utility",
    },
    {
        id: "text",
        label: "Text",
        className: "text-end fw-semibold",
        icon: FiAlignLeft,
        caption: "Set alignment and emphasis together",
    },
];

const Page = () => {
    const section = bootstrapSections.find((item) => item.slug === "utilities");
    const [activeFilter, setActiveFilter] = useState("all");
    const [activeDemo, setActiveDemo] = useState("spacing");
    const lessons = useMemo(
        () =>
            section.items.map((item, index) => ({
                ...item,
                number: String(index + 1).padStart(2, "0"),
                ...utilityDetails[item.slug],
            })),
        [section.items],
    );
    const visibleLessons =
        activeFilter === "all" ? lessons : lessons.filter((item) => item.group === activeFilter);
    const selectedDemo = demos.find((demo) => demo.id === activeDemo);
    const DemoIcon = selectedDemo.icon;

    return (
        <main className={styles.page}>
            <div className={styles.shell}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Utilities</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.kicker}>
                            <FiSliders aria-hidden="true" /> BOOTSTRAP TOOLKIT / UTILITIES
                        </p>
                        <h1>Small classes. Precise control over the details.</h1>
                        <p className={styles.heroSummary}>
                            Bootstrap utilities let you adjust layout, spacing, color, text, and
                            more directly in your markup. Learn the class patterns, choose the
                            smallest useful change, and keep the result responsive and easy to
                            maintain.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryButton} href="#utility-library">
                                Browse utility lessons <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                className={styles.textButton}
                                href="https://getbootstrap.com/docs/5.3/utilities/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official utilities docs <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                        <div className={styles.heroStats}>
                            <span>
                                <b>{lessons.length}</b> focused lessons
                            </span>
                            <i />
                            <span>
                                <b>04</b> practical groups
                            </span>
                            <i />
                            <span>
                                <b>01</b> utility at a time
                            </span>
                        </div>
                    </div>
                    <div className={styles.heroVisual}>
                        <div className={styles.visualTop}>
                            <span>
                                <i /> INTERFACE / UTILITY WORKBENCH
                            </span>
                            <b>CSS / 01</b>
                        </div>
                        <div
                            className={styles.demoTabs}
                            role="group"
                            aria-label="Choose a utility example"
                        >
                            {demos.map(({ id, label, icon: Icon }) => (
                                <button
                                    aria-pressed={activeDemo === id}
                                    key={id}
                                    onClick={() => setActiveDemo(id)}
                                    type="button"
                                >
                                    <Icon aria-hidden="true" />
                                    <span>{label}</span>
                                </button>
                            ))}
                        </div>
                        <div className={styles.previewWindow}>
                            <div className={styles.windowBar}>
                                <span>PREVIEW / SMALL CLASS COMBINATION</span>
                                <span>
                                    <i />
                                    <i />
                                    <i />
                                </span>
                            </div>
                            <div className={styles.demoCanvas}>
                                {activeDemo === "spacing" && (
                                    <div className={styles.spacingDemo}>
                                        <article>
                                            <span>01</span>
                                            <b>Readable spacing</b>
                                            <small>Padding and gap share one scale.</small>
                                        </article>
                                        <article>
                                            <span>02</span>
                                            <b>Clear grouping</b>
                                            <small>Related controls stay together.</small>
                                        </article>
                                    </div>
                                )}
                                {activeDemo === "display" && (
                                    <div className={styles.displayDemo}>
                                        <span>Navigation</span>
                                        <span>Resources</span>
                                        <span>Profile</span>
                                    </div>
                                )}
                                {activeDemo === "text" && (
                                    <div className={styles.textDemo}>
                                        <small>ARTICLE / READING TIME</small>
                                        <b>Make the key detail easy to find.</b>
                                        <p>
                                            Utilities can make a small typographic adjustment
                                            without a custom selector.
                                        </p>
                                        <span>RIGHT ALIGNED / SEMIBOLD</span>
                                    </div>
                                )}
                            </div>
                            <div className={styles.demoCode}>
                                <FiCode aria-hidden="true" />
                                <code>{selectedDemo.className}</code>
                                <span>Utility classes</span>
                            </div>
                        </div>
                        <div className={styles.visualFoot}>
                            <DemoIcon aria-hidden="true" />
                            <span>{selectedDemo.caption}</span>
                        </div>
                    </div>
                </header>

                <section className={styles.intro}>
                    <div>
                        <p className={styles.sectionLabel}>WHAT UTILITIES ARE FOR</p>
                        <h2>Make a targeted change without writing another rule.</h2>
                    </div>
                    <p>
                        Utility classes are single-purpose declarations with a consistent naming
                        pattern. They work well for local adjustments and responsive states. When
                        markup accumulates many competing utilities, a component class or reusable
                        pattern may be clearer.
                    </p>
                </section>

                <section className={styles.utilityFlow} aria-label="A practical utility workflow">
                    <div className={styles.flowHeading}>
                        <div>
                            <p className={styles.sectionLabel}>A PRACTICAL WORKFLOW</p>
                            <h2>Use a utility with a reason.</h2>
                        </div>
                        <span>MARKUP / CSS</span>
                    </div>
                    <div className={styles.flowSteps}>
                        <article>
                            <span>01</span>
                            <b>Find the need</b>
                            <small>Spacing, color, display</small>
                        </article>
                        <i />
                        <article>
                            <span>02</span>
                            <b>Choose a class</b>
                            <small>Keep the change specific</small>
                        </article>
                        <i />
                        <article>
                            <span>03</span>
                            <b>Check breakpoints</b>
                            <small>Responsive where needed</small>
                        </article>
                        <i />
                        <article>
                            <span>04</span>
                            <b>Review the markup</b>
                            <small>Keep it understandable</small>
                        </article>
                    </div>
                </section>

                <section className={styles.library} id="utility-library">
                    <div className={styles.libraryHeading}>
                        <div>
                            <p className={styles.sectionLabel}>01 / UTILITY LIBRARY</p>
                            <h2>Explore the class families by the job they do.</h2>
                        </div>
                        <span className={styles.lessonCount}>
                            <b>{visibleLessons.length}</b> lessons
                        </span>
                    </div>
                    <div
                        className={styles.filters}
                        role="group"
                        aria-label="Filter utility lessons"
                    >
                        {filters.map(({ id, label, icon: Icon }) => (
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
                    <div className={styles.lessonGrid}>
                        {visibleLessons.map(
                            ({ to, slug, number, label, summary, focus, icon: Icon }) => (
                                <NavLink className={styles.lessonCard} key={slug} to={to}>
                                    <span className={styles.lessonTop}>
                                        <span>{number}</span>
                                        <Icon aria-hidden="true" />
                                    </span>
                                    <span className={styles.lessonFocus}>{focus}</span>
                                    <b>{label}</b>
                                    <span className={styles.lessonSummary}>{summary}</span>
                                    <span className={styles.lessonAction}>
                                        Open lesson <FiArrowRight aria-hidden="true" />
                                    </span>
                                </NavLink>
                            ),
                        )}
                    </div>
                </section>

                <section className={styles.customization}>
                    <div className={styles.customizationIntro}>
                        <p className={styles.sectionLabel}>02 / CUSTOMIZE THE SYSTEM</p>
                        <h2>Need a class Bootstrap does not provide?</h2>
                        <p>
                            Use the Utility API during Sass compilation to add, remove, or customize
                            generated utilities for your project.
                        </p>
                        <a
                            href="https://getbootstrap.com/docs/5.3/utilities/api/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Learn about the Utility API <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                    <div className={styles.customizationSteps}>
                        <article>
                            <span>01</span>
                            <div>
                                <b>Start with the built-in class</b>
                                <p>
                                    Check whether Bootstrap already includes the property and value
                                    you need.
                                </p>
                            </div>
                            <FiCheck aria-hidden="true" />
                        </article>
                        <article>
                            <span>02</span>
                            <div>
                                <b>Keep one-off exceptions local</b>
                                <p>
                                    Use a component class when a style belongs to a reusable
                                    component or repeated pattern.
                                </p>
                            </div>
                            <FiCheck aria-hidden="true" />
                        </article>
                        <article>
                            <span>03</span>
                            <div>
                                <b>Extend through Sass when needed</b>
                                <p>
                                    Use the Utility API for project-wide additions that should
                                    follow Bootstrap's utility conventions.
                                </p>
                            </div>
                            <FiCheck aria-hidden="true" />
                        </article>
                    </div>
                </section>

                <section className={styles.practice}>
                    <span className={styles.practiceIcon}>
                        <FiCode aria-hidden="true" />
                    </span>
                    <div>
                        <p className={styles.sectionLabel}>MINI PRACTICE</p>
                        <h2>Build a responsive resource tile.</h2>
                        <p>
                            Set a full-width base, add spacing, then use responsive display and text
                            utilities to tune the tile at wider sizes. Keep the most important
                            content visible at every breakpoint.
                        </p>
                    </div>
                    <div className={styles.practiceClasses}>
                        <code>w-100 p-3</code>
                        <code>d-flex gap-3</code>
                        <code>text-body-secondary</code>
                        <span>Specific classes, clear intent.</span>
                    </div>
                </section>

                <nav className={styles.nextNavigation} aria-label="Utilities section navigation">
                    <NavLink to="/helpers">
                        <span>
                            <small>RELATED SECTION</small>
                            <b>Helpers</b>
                        </span>
                        <FiArrowLeft aria-hidden="true" />
                    </NavLink>
                    <a
                        href="https://getbootstrap.com/docs/5.3/utilities/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <span>
                            <small>OFFICIAL REFERENCE</small>
                            <b>Bootstrap utilities</b>
                        </span>
                        <FiExternalLink aria-hidden="true" />
                    </a>
                </nav>
            </div>
        </main>
    );
};

export default Page;
