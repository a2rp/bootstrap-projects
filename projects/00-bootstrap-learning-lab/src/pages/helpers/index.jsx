import { useMemo, useState } from "react";
import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiEye,
    FiGrid,
    FiLayers,
    FiLink,
    FiMove,
    FiType,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import { bootstrapSections } from "../../data/bootstrapSections.js";
import styles from "./styles.module.css";

const helperDetails = {
    clearfix: {
        group: "layout",
        focus: "FLOAT CONTAINMENT",
        summary: "Contain floated children when an existing layout still depends on floats.",
        icon: FiLayers,
    },
    "color-and-background": {
        group: "visual",
        focus: "COLOR",
        summary: "Set readable text and background colors with contextual helper classes.",
        icon: FiGrid,
    },
    "colored-links": {
        group: "visual",
        focus: "LINK STYLING",
        summary: "Apply theme-aware link colors while preserving useful hover and focus states.",
        icon: FiLink,
    },
    "focus-ring": {
        group: "accessibility",
        focus: "KEYBOARD FOCUS",
        summary: "Make keyboard focus visible with configurable focus-ring utilities.",
        icon: FiEye,
    },
    "icon-link": {
        group: "content",
        focus: "ICON + LABEL",
        summary: "Pair an icon with link text and keep the icon aligned with the text flow.",
        icon: FiLink,
    },
    ratio: {
        group: "layout",
        focus: "ASPECT RATIO",
        summary: "Maintain a consistent responsive frame for embedded media and other content.",
        icon: FiGrid,
    },
    position: {
        group: "layout",
        focus: "PLACEMENT",
        summary: "Place an element at an edge or center point inside a positioned parent.",
        icon: FiMove,
    },
    stacks: {
        group: "layout",
        focus: "ELEMENT SPACING",
        summary: "Arrange siblings in a vertical or horizontal stack with consistent gaps.",
        icon: FiLayers,
    },
    "stretched-link": {
        group: "content",
        focus: "CLICKABLE CARD",
        summary: "Extend a link's hit area across a containing card without extra markup.",
        icon: FiLink,
    },
    "text-truncation": {
        group: "content",
        focus: "LONG TEXT",
        summary: "Prevent long single-line text from breaking a compact layout.",
        icon: FiType,
    },
    "vertical-rule": {
        group: "layout",
        focus: "VISUAL DIVIDER",
        summary: "Add a responsive vertical divider between neighboring content areas.",
        icon: FiMove,
    },
    "visually-hidden": {
        group: "accessibility",
        focus: "SCREEN READERS",
        summary: "Keep useful text available to assistive technology while hiding it visually.",
        icon: FiEye,
    },
};

const filters = [
    { id: "all", label: "All helpers" },
    { id: "layout", label: "Layout" },
    { id: "visual", label: "Color and style" },
    { id: "content", label: "Content" },
    { id: "accessibility", label: "Accessibility" },
];

const demoOptions = [
    {
        id: "stack",
        label: "Stack",
        className: "vstack gap-3",
        icon: FiLayers,
        note: "Vertical rhythm from one utility",
    },
    {
        id: "ratio",
        label: "Ratio",
        className: "ratio ratio-16x9",
        icon: FiGrid,
        note: "A responsive 16:9 media frame",
    },
    {
        id: "focus",
        label: "Focus ring",
        className: "focus-ring",
        icon: FiEye,
        note: "A visible keyboard focus treatment",
    },
];

const Page = () => {
    const section = bootstrapSections.find((item) => item.slug === "helpers");
    const [activeFilter, setActiveFilter] = useState("all");
    const [activeDemo, setActiveDemo] = useState("stack");
    const lessons = useMemo(
        () =>
            section.items.map((item, index) => ({
                ...item,
                number: String(index + 1).padStart(2, "0"),
                ...helperDetails[item.slug],
            })),
        [section.items],
    );
    const visibleLessons =
        activeFilter === "all" ? lessons : lessons.filter((item) => item.group === activeFilter);
    const selectedDemo = demoOptions.find((option) => option.id === activeDemo);
    const DemoIcon = selectedDemo.icon;

    return (
        <main className={styles.page}>
            <div className={styles.shell}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Helpers</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.kicker}>
                            <FiLayers aria-hidden="true" /> BOOTSTRAP TOOLKIT / HELPERS
                        </p>
                        <h1>Small utilities for the details that make a layout work.</h1>
                        <p className={styles.heroSummary}>
                            Bootstrap helpers solve focused interface tasks: align content, manage
                            color, handle text, and support accessibility. Learn what each class
                            changes, then combine it with your layout instead of adding extra CSS.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryButton} href="#helper-library">
                                Explore the helpers <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                className={styles.textButton}
                                href="https://getbootstrap.com/docs/5.3/helpers/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official helpers docs <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                        <div className={styles.heroStats}>
                            <span>
                                <b>{lessons.length}</b> focused helpers
                            </span>
                            <i />
                            <span>
                                <b>05</b> useful groups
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
                                <i /> UTILITY WORKBENCH
                            </span>
                            <b>HELPER / 01</b>
                        </div>
                        <div
                            className={styles.demoTabs}
                            role="group"
                            aria-label="Choose a helper example"
                        >
                            {demoOptions.map(({ id, label, icon: Icon }) => (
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
                        <div className={styles.demoSurface}>
                            <div className={styles.demoSurfaceTop}>
                                <span>PREVIEW</span>
                                <span>
                                    <i />
                                    <i />
                                    <i />
                                </span>
                            </div>
                            <div
                                className={`${styles.demoCanvas} ${activeDemo === "ratio" ? styles.demoCanvasRatio : ""}`}
                            >
                                {activeDemo === "stack" && (
                                    <div className={styles.stackPreview}>
                                        <article>
                                            <span>01</span>
                                            <b>Clear hierarchy</b>
                                            <small>Spacing stays consistent</small>
                                        </article>
                                        <article>
                                            <span>02</span>
                                            <b>Less custom CSS</b>
                                            <small>Use the utility where it fits</small>
                                        </article>
                                        <article>
                                            <span>03</span>
                                            <b>Responsive by default</b>
                                            <small>Keep the layout flexible</small>
                                        </article>
                                    </div>
                                )}
                                {activeDemo === "ratio" && (
                                    <div className={styles.ratioPreview}>
                                        <span>
                                            <FiGrid aria-hidden="true" />
                                        </span>
                                        <b>16 : 9</b>
                                        <small>MEDIA FRAME</small>
                                    </div>
                                )}
                                {activeDemo === "focus" && (
                                    <div className={styles.focusPreview}>
                                        <button type="button">
                                            <FiCheck aria-hidden="true" /> Continue
                                        </button>
                                        <small>Try keyboard focus</small>
                                    </div>
                                )}
                            </div>
                            <div className={styles.demoCode}>
                                <FiCode aria-hidden="true" />
                                <code>{selectedDemo.className}</code>
                                <span>Bootstrap class</span>
                            </div>
                        </div>
                        <div className={styles.visualFoot}>
                            <DemoIcon aria-hidden="true" />
                            <span>{selectedDemo.note}</span>
                        </div>
                    </div>
                </header>

                <section className={styles.intro}>
                    <div>
                        <p className={styles.sectionLabel}>WHAT A HELPER DOES</p>
                        <h2>One small class can handle a common interface detail.</h2>
                    </div>
                    <p>
                        Helpers are concise classes for specific jobs. They can adjust presentation
                        or provide a small behavior, but they do not replace semantic HTML,
                        accessible interaction, or a sound page layout.
                    </p>
                </section>

                <section className={styles.workflow} aria-label="How to use a Bootstrap helper">
                    <div className={styles.workflowHeading}>
                        <div>
                            <p className={styles.sectionLabel}>A PRACTICAL WAY TO USE THEM</p>
                            <h2>Understand the need before adding a class.</h2>
                        </div>
                        <span>UTILITY / FLOW</span>
                    </div>
                    <div className={styles.workflowSteps}>
                        <article>
                            <span>01</span>
                            <b>Spot the detail</b>
                            <small>Spacing, color, focus, or text</small>
                        </article>
                        <i />
                        <article>
                            <span>02</span>
                            <b>Pick one helper</b>
                            <small>Use its documented class</small>
                        </article>
                        <i />
                        <article>
                            <span>03</span>
                            <b>Check the result</b>
                            <small>Responsive and accessible</small>
                        </article>
                        <i />
                        <article>
                            <span>04</span>
                            <b>Keep what helps</b>
                            <small>Remove redundant styles</small>
                        </article>
                    </div>
                </section>

                <section className={styles.library} id="helper-library">
                    <div className={styles.libraryHeading}>
                        <div>
                            <p className={styles.sectionLabel}>01 / HELPER LIBRARY</p>
                            <h2>Find a small tool for the job at hand.</h2>
                        </div>
                        <span className={styles.lessonCount}>
                            <b>{visibleLessons.length}</b> helpers
                        </span>
                    </div>
                    <div
                        className={styles.filters}
                        role="group"
                        aria-label="Filter helpers by purpose"
                    >
                        {filters.map((filter) => (
                            <button
                                aria-pressed={activeFilter === filter.id}
                                className={activeFilter === filter.id ? styles.filterActive : ""}
                                key={filter.id}
                                onClick={() => setActiveFilter(filter.id)}
                                type="button"
                            >
                                {filter.label}
                                <FiArrowRight aria-hidden="true" />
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
                                        Open helper <FiArrowRight aria-hidden="true" />
                                    </span>
                                </NavLink>
                            ),
                        )}
                    </div>
                </section>

                <section className={styles.guidance}>
                    <div className={styles.guidanceIntro}>
                        <p className={styles.sectionLabel}>02 / USE WITH CARE</p>
                        <h2>Utilities should make the interface clearer.</h2>
                        <p>
                            A helper is useful when it removes repetitive CSS without hiding intent.
                        </p>
                    </div>
                    <div className={styles.guidanceList}>
                        <article>
                            <span>01</span>
                            <div>
                                <b>Choose the class for its purpose</b>
                                <p>
                                    Use a focus helper for focus, a ratio helper for an aspect
                                    ratio, and a stack helper for sibling spacing.
                                </p>
                            </div>
                            <FiCheck aria-hidden="true" />
                        </article>
                        <article>
                            <span>02</span>
                            <div>
                                <b>Keep color and contrast readable</b>
                                <p>
                                    Contextual color classes still need sufficient contrast in every
                                    state and theme.
                                </p>
                            </div>
                            <FiCheck aria-hidden="true" />
                        </article>
                        <article>
                            <span>03</span>
                            <div>
                                <b>Do not hide essential information</b>
                                <p>
                                    Visually hidden text remains available to assistive technology;
                                    it should still make sense when read aloud.
                                </p>
                            </div>
                            <FiCheck aria-hidden="true" />
                        </article>
                        <article>
                            <span>04</span>
                            <div>
                                <b>Prefer layout tools for new layouts</b>
                                <p>
                                    Use Grid or Flexbox to arrange a page. A helper such as clearfix
                                    is mainly for containing legacy floats.
                                </p>
                            </div>
                            <FiCheck aria-hidden="true" />
                        </article>
                    </div>
                </section>

                <section className={styles.practice}>
                    <div className={styles.practiceIcon}>
                        <FiCode aria-hidden="true" />
                    </div>
                    <div className={styles.practiceCopy}>
                        <p className={styles.sectionLabel}>MINI PRACTICE</p>
                        <h2>Polish a resource card with two helpers.</h2>
                        <p>
                            Use a stack to space the title and description, then add a stretched
                            link to make the card easier to open. Keep the link label clear for
                            keyboard and screen-reader users.
                        </p>
                    </div>
                    <div className={styles.practiceCode}>
                        <code>vstack gap-2</code>
                        <code>stretched-link</code>
                        <span>Structure first, helper second.</span>
                    </div>
                </section>

                <nav className={styles.nextNavigation} aria-label="Helpers section navigation">
                    <NavLink to="/components">
                        <span>
                            <small>RELATED SECTION</small>
                            <b>Components</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                    <a
                        href="https://getbootstrap.com/docs/5.3/helpers/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <span>
                            <small>OFFICIAL REFERENCE</small>
                            <b>Bootstrap helpers</b>
                        </span>
                        <FiExternalLink aria-hidden="true" />
                    </a>
                </nav>
            </div>
        </main>
    );
};

export default Page;
