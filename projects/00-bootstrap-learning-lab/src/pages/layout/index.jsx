import { useMemo, useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiExternalLink,
    FiGrid,
    FiLayers,
    FiMaximize,
    FiMonitor,
    FiSmartphone,
    FiTablet,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import { bootstrapSections } from "../../data/bootstrapSections.js";
import styles from "./styles.module.css";

const layoutDetails = {
    breakpoints: {
        focus: "RESPONSIVE THRESHOLDS",
        summary: "Understand the viewport widths where responsive layout changes can take effect.",
        icon: FiMonitor,
    },
    containers: {
        focus: "PAGE WIDTH",
        summary: "Center content and set responsive maximum widths with container classes.",
        icon: FiMaximize,
    },
    "grid-system": {
        focus: "12-COLUMN GRID",
        summary: "Arrange content with rows and responsive columns built on Flexbox.",
        icon: FiGrid,
    },
    columns: {
        focus: "COLUMN BEHAVIOR",
        summary: "Control how columns wrap, grow, shrink, and align within a row.",
        icon: FiLayers,
    },
    gutters: {
        focus: "SPACE BETWEEN COLUMNS",
        summary: "Adjust the horizontal and vertical spacing between grid columns.",
        icon: FiArrowRight,
    },
    "css-grid": {
        focus: "TWO-DIMENSIONAL GRID",
        summary: "Use Bootstrap's optional CSS Grid system for row and column placement.",
        icon: FiGrid,
    },
    "layout-utilities": {
        focus: "DISPLAY AND ALIGNMENT",
        summary: "Use display, flex, and other utilities to tune everyday layout details.",
        icon: FiMaximize,
    },
};

const viewportOptions = [
    {
        id: "mobile",
        label: "Mobile",
        width: "390 px",
        columns: 1,
        icon: FiSmartphone,
        className: "col-12",
    },
    {
        id: "tablet",
        label: "Tablet",
        width: "768 px",
        columns: 2,
        icon: FiTablet,
        className: "col-12 col-md-6",
    },
    {
        id: "desktop",
        label: "Desktop",
        width: "1280 px",
        columns: 3,
        icon: FiMonitor,
        className: "col-12 col-md-6 col-xl-4",
    },
];

const Page = () => {
    const section = bootstrapSections.find((item) => item.slug === "layout");
    const [activeViewport, setActiveViewport] = useState("desktop");
    const lessons = useMemo(
        () =>
            section.items.map((item, index) => ({
                ...item,
                number: String(index + 1).padStart(2, "0"),
                ...layoutDetails[item.slug],
            })),
        [section.items],
    );
    const viewport = viewportOptions.find((option) => option.id === activeViewport);
    const ViewportIcon = viewport.icon;

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Layout</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiGrid aria-hidden="true" /> BOOTSTRAP FOUNDATIONS / LAYOUT
                        </p>
                        <h1>Build a responsive page from the outside in.</h1>
                        <p className={styles.heroText}>
                            Start with a container, arrange content with rows and columns, then tune
                            spacing and alignment. Bootstrap layout tools adapt the structure as the
                            viewport changes.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#layout-lessons">
                                Explore layout lessons <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/layout/grid/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official layout docs <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                        <div className={styles.heroFacts}>
                            <span>
                                <b>07</b> focused lessons
                            </span>
                            <i />
                            <span>
                                <b>12</b> grid columns
                            </span>
                            <i />
                            <span>
                                <b>01</b> responsive system
                            </span>
                        </div>
                    </div>
                    <div className={styles.heroVisual}>
                        <div className={styles.visualTop}>
                            <span>
                                <i /> PAGE STRUCTURE / RESPONSIVE GRID
                            </span>
                            <span>LAYOUT / 01</span>
                        </div>
                        <div className={styles.layoutMock}>
                            <div className={styles.mockHeader}>
                                <b>FIELDNOTES</b>
                                <span>Guides</span>
                                <span>Projects</span>
                                <i>Menu</i>
                            </div>
                            <div className={styles.mockBody}>
                                <div className={styles.mockIntro}>
                                    <small>LAYOUT PREVIEW</small>
                                    <b>One structure, more room.</b>
                                    <span>Use the viewport controls below.</span>
                                </div>
                                <div className={styles.mockCards}>
                                    <article>
                                        <i />
                                        <b>Container</b>
                                        <span>Sets the content width</span>
                                    </article>
                                    <article>
                                        <i />
                                        <b>Grid</b>
                                        <span>Organizes the columns</span>
                                    </article>
                                    <article>
                                        <i />
                                        <b>Gutters</b>
                                        <span>Space between items</span>
                                    </article>
                                </div>
                            </div>
                            <div className={styles.mockFooter}>
                                <span>RESPONSIVE / MOBILE FIRST</span>
                                <FiCheck aria-hidden="true" />
                            </div>
                        </div>
                        <div className={styles.visualFoot}>
                            <span>
                                <FiLayers aria-hidden="true" /> CONTAINER + ROW + COLUMNS
                            </span>
                            <FiArrowRight aria-hidden="true" />
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div>
                        <p className={styles.eyebrow}>THE LAYOUT STACK</p>
                        <h2>Give each layer one clear responsibility.</h2>
                    </div>
                    <p>
                        Bootstrap's familiar grid is a responsive, mobile-first system based on
                        containers, rows, and columns. Use breakpoints to adapt the layout, gutters
                        to set breathing room, and utilities when a small alignment change is all
                        you need.
                    </p>
                </section>

                <section className={styles.responsiveLab} aria-labelledby="responsive-heading">
                    <div className={styles.labHeading}>
                        <div>
                            <p className={styles.eyebrow}>01 / RESPONSIVE GRID PREVIEW</p>
                            <h2 id="responsive-heading">
                                See the same content adapt to the screen.
                            </h2>
                        </div>
                        <p>
                            Choose a viewport. The example changes from one column to two, then
                            three, like a mobile-first Bootstrap grid.
                        </p>
                    </div>
                    <div
                        className={styles.viewportControls}
                        role="group"
                        aria-label="Choose a preview viewport"
                    >
                        {viewportOptions.map(({ id, label, width, icon: Icon }) => (
                            <button
                                aria-pressed={activeViewport === id}
                                className={activeViewport === id ? styles.viewportActive : ""}
                                key={id}
                                onClick={() => setActiveViewport(id)}
                                type="button"
                            >
                                <Icon aria-hidden="true" />
                                <span>{label}</span>
                                <small>{width}</small>
                            </button>
                        ))}
                    </div>
                    <div
                        className={`${styles.previewFrame} ${styles[`preview-${activeViewport}`]}`}
                    >
                        <div className={styles.frameTop}>
                            <span>
                                <ViewportIcon aria-hidden="true" /> {viewport.width} VIEWPORT
                            </span>
                            <code>{viewport.className}</code>
                        </div>
                        <div className={styles.previewGrid}>
                            {[
                                "Choose a container",
                                "Build a row",
                                "Add columns",
                                "Set the gutters",
                                "Test each width",
                                "Keep content clear",
                            ].map((label, index) => (
                                <article key={label}>
                                    <span>0{index + 1}</span>
                                    <b>{label}</b>
                                    <small>Responsive content block</small>
                                </article>
                            ))}
                        </div>
                        <div className={styles.frameFoot}>
                            <span>
                                {viewport.columns} {viewport.columns === 1 ? "COLUMN" : "COLUMNS"}{" "}
                                AT THIS WIDTH
                            </span>
                            <span>
                                <FiCheck aria-hidden="true" /> Mobile first
                            </span>
                        </div>
                    </div>
                </section>

                <section className={styles.library} id="layout-lessons">
                    <div className={styles.libraryHeading}>
                        <div>
                            <p className={styles.eyebrow}>02 / LAYOUT LESSONS</p>
                            <h2>Learn each piece, then put them together.</h2>
                        </div>
                        <span>
                            <b>{lessons.length}</b> lessons
                        </span>
                    </div>
                    <div className={styles.lessonGrid}>
                        {lessons.map(({ to, slug, number, label, summary, focus, icon: Icon }) => (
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
                        ))}
                    </div>
                </section>

                <section className={styles.buildFlow}>
                    <div className={styles.flowIntro}>
                        <p className={styles.eyebrow}>03 / BUILD IN ORDER</p>
                        <h2>Start with the frame. Finish with the details.</h2>
                        <p>
                            A small, repeatable sequence keeps responsive layouts easier to reason
                            about.
                        </p>
                    </div>
                    <div className={styles.flowList}>
                        <article>
                            <span>01</span>
                            <div>
                                <b>Set a container</b>
                                <p>
                                    Choose a responsive container or a fluid one based on the page
                                    content.
                                </p>
                            </div>
                            <FiMaximize aria-hidden="true" />
                        </article>
                        <article>
                            <span>02</span>
                            <div>
                                <b>Create a row and columns</b>
                                <p>
                                    Use the grid when content needs a clear column structure across
                                    screen sizes.
                                </p>
                            </div>
                            <FiGrid aria-hidden="true" />
                        </article>
                        <article>
                            <span>03</span>
                            <div>
                                <b>Choose breakpoint behavior</b>
                                <p>
                                    Let columns stack at small widths and spread out when the
                                    content has room.
                                </p>
                            </div>
                            <FiTablet aria-hidden="true" />
                        </article>
                        <article>
                            <span>04</span>
                            <div>
                                <b>Adjust gutters and alignment</b>
                                <p>
                                    Finish with consistent gaps and only the alignment utilities the
                                    design needs.
                                </p>
                            </div>
                            <FiCheck aria-hidden="true" />
                        </article>
                    </div>
                </section>

                <section className={styles.codeExample}>
                    <div>
                        <p className={styles.eyebrow}>A RESPONSIVE STARTING POINT</p>
                        <h2>Stack first, add columns at wider breakpoints.</h2>
                        <p>
                            Here each card uses the full row on small screens, half the row at the
                            medium breakpoint, and one third at extra large widths.
                        </p>
                    </div>
                    <pre>
                        <code>{`<div className="container">\n  <div className="row g-3">\n    <div className="col-12 col-md-6 col-xl-4">\n      <article className="card h-100">A responsive card</article>\n    </div>\n  </div>\n</div>`}</code>
                    </pre>
                </section>

                <nav className={styles.nextNavigation} aria-label="Layout section navigation">
                    <NavLink to="/getting-started">
                        <span>
                            <small>PREVIOUS SECTION</small>
                            <b>Getting started</b>
                        </span>
                        <FiArrowLeft aria-hidden="true" />
                    </NavLink>
                    <NavLink to="/content">
                        <span>
                            <small>NEXT SECTION</small>
                            <b>Content</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default Page;
