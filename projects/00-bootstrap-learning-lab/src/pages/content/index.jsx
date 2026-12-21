import { useState } from "react";
import {
    FiAlignLeft,
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiExternalLink,
    FiEye,
    FiImage,
    FiLayers,
    FiTable,
    FiType,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import { bootstrapSections } from "../../data/bootstrapSections.js";
import styles from "./styles.module.css";

const topics = {
    reboot: {
        group: "foundation",
        summary:
            "Set a consistent starting point for browser defaults, spacing, and common elements.",
        focus: "BASE STYLES",
        icon: FiLayers,
    },
    typography: {
        group: "foundation",
        summary:
            "Create a readable hierarchy with headings, body text, lists, inline text, and responsive sizing.",
        focus: "TYPE SYSTEM",
        icon: FiType,
    },
    images: {
        group: "media",
        summary:
            "Make images responsive and control how they align, scale, or fit their containers.",
        focus: "RESPONSIVE MEDIA",
        icon: FiImage,
    },
    tables: {
        group: "data",
        summary:
            "Style tabular information with clear borders, variants, and responsive overflow handling.",
        focus: "STRUCTURED DATA",
        icon: FiTable,
    },
    figures: {
        group: "media",
        summary: "Pair media with captions using a semantic, consistently styled figure pattern.",
        focus: "IMAGE CAPTIONS",
        icon: FiEye,
    },
};

const filters = [
    { id: "all", label: "All topics" },
    { id: "foundation", label: "Page foundation" },
    { id: "media", label: "Images and figures" },
    { id: "data", label: "Data presentation" },
];

const Page = () => {
    const section = bootstrapSections.find((item) => item.slug === "content");
    const contentTopics = section.items.map((item, index) => ({
        ...item,
        number: String(index + 1).padStart(2, "0"),
        ...topics[item.slug],
    }));
    const [activeFilter, setActiveFilter] = useState("all");
    const visibleTopics =
        activeFilter === "all"
            ? contentTopics
            : contentTopics.filter((item) => item.group === activeFilter);

    return (
        <main className={styles.page}>
            <div className={styles.shell}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Content</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.kicker}>
                            <FiAlignLeft aria-hidden="true" /> BOOTSTRAP TOOLKIT / CONTENT
                        </p>
                        <h1>Give every piece of content a clear place.</h1>
                        <p className={styles.heroSummary}>
                            Build a dependable content layer with Bootstrap's reboot styles,
                            typography, responsive media, tables, and figures. Learn how the
                            defaults work, then use each pattern where it helps people read and
                            understand your page.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryButton} href="#content-topics">
                                Explore content topics <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                className={styles.textButton}
                                href="https://getbootstrap.com/docs/5.3/content/reboot/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official content docs <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                        <div className={styles.heroStats}>
                            <span>
                                <b>05</b> focused lessons
                            </span>
                            <i />
                            <span>
                                <b>01</b> content foundation
                            </span>
                            <i />
                            <span>
                                <b>04</b> content checks
                            </span>
                        </div>
                    </div>
                    <div
                        className={styles.heroArt}
                        aria-label="A sample article showing content styles, an image, and a data table"
                    >
                        <div className={styles.artTop}>
                            <span>
                                <i /> CONTENT PREVIEW
                            </span>
                            <b>ARTICLE / 01</b>
                        </div>
                        <div className={styles.previewSheet}>
                            <div className={styles.previewMeta}>
                                <span>FIELD GUIDE</span>
                                <span>6 MIN READ</span>
                            </div>
                            <h2>Make information easier to scan.</h2>
                            <p>
                                Build a clear reading flow with useful headings, supporting media,
                                and well-structured data.
                            </p>
                            <div className={styles.previewImage}>
                                <span>RESPONSIVE IMAGE</span>
                                <i />
                                <i />
                                <i />
                            </div>
                            <div className={styles.previewCaption}>
                                <FiImage aria-hidden="true" />
                                <span>Figure caption keeps context with the image.</span>
                            </div>
                            <div className={styles.previewTable}>
                                <span>Item</span>
                                <span>Type</span>
                                <span>Status</span>
                                <i />
                                <i />
                                <i />
                                <i />
                                <i />
                                <i />
                            </div>
                        </div>
                        <div className={styles.artCaption}>
                            <FiCheck aria-hidden="true" />
                            <span>Start with meaning. Add visual treatment.</span>
                        </div>
                    </div>
                </header>

                <section className={styles.intro}>
                    <div>
                        <p className={styles.sectionLabel}>THE CONTENT LAYER</p>
                        <h2>Structure first, presentation second.</h2>
                    </div>
                    <p>
                        Bootstrap content styles help common HTML elements feel consistent across a
                        site. Semantic markup still matters: choose headings, tables, images, and
                        captions for what they mean, then use classes to refine their appearance.
                    </p>
                </section>

                <section
                    className={styles.readingPath}
                    aria-label="How the content lessons fit together"
                >
                    <div className={styles.pathHeading}>
                        <div>
                            <p className={styles.sectionLabel}>A SIMPLE READING PATH</p>
                            <h2>Build from the page baseline outward.</h2>
                        </div>
                        <span>
                            01 <i /> 05
                        </span>
                    </div>
                    <div className={styles.pathSteps}>
                        <article>
                            <span>01</span>
                            <b>Normalize</b>
                            <small>Reboot</small>
                        </article>
                        <i />
                        <article>
                            <span>02</span>
                            <b>Organize</b>
                            <small>Typography</small>
                        </article>
                        <i />
                        <article>
                            <span>03</span>
                            <b>Illustrate</b>
                            <small>Images and figures</small>
                        </article>
                        <i />
                        <article>
                            <span>04</span>
                            <b>Compare</b>
                            <small>Tables</small>
                        </article>
                    </div>
                </section>

                <section className={styles.library} id="content-topics">
                    <div className={styles.libraryHeading}>
                        <div>
                            <p className={styles.sectionLabel}>01 / CONTENT LESSONS</p>
                            <h2>Choose what your page needs to present.</h2>
                        </div>
                        <span className={styles.topicCount}>
                            <b>{visibleTopics.length}</b> topics
                        </span>
                    </div>
                    <div
                        className={styles.filters}
                        role="group"
                        aria-label="Filter content lessons"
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
                    <div className={styles.topicGrid}>
                        {visibleTopics.map(
                            ({ to, slug, number, label, summary, focus, icon: Icon }) => (
                                <NavLink className={styles.topicCard} key={slug} to={to}>
                                    <span className={styles.topicTop}>
                                        <span>{number}</span>
                                        <Icon aria-hidden="true" />
                                    </span>
                                    <span className={styles.topicFocus}>{focus}</span>
                                    <b>{label}</b>
                                    <span className={styles.topicSummary}>{summary}</span>
                                    <span className={styles.topicAction}>
                                        Open lesson <FiArrowRight aria-hidden="true" />
                                    </span>
                                </NavLink>
                            ),
                        )}
                    </div>
                </section>

                <section className={styles.principles}>
                    <div className={styles.principlesIntro}>
                        <p className={styles.sectionLabel}>02 / CONTENT PRINCIPLES</p>
                        <h2>Keep the meaning visible in the markup.</h2>
                        <p>
                            Good content styling makes information easier to use without hiding its
                            structure from assistive technology or smaller screens.
                        </p>
                    </div>
                    <div className={styles.principleList}>
                        <article>
                            <span>01</span>
                            <div>
                                <b>Use headings in order</b>
                                <p>
                                    Choose headings by document hierarchy, not only by how large
                                    they look.
                                </p>
                            </div>
                            <FiType aria-hidden="true" />
                        </article>
                        <article>
                            <span>02</span>
                            <div>
                                <b>Give images useful alternatives</b>
                                <p>
                                    Write concise alt text when an image adds meaning. Use empty alt
                                    text for purely decorative images.
                                </p>
                            </div>
                            <FiImage aria-hidden="true" />
                        </article>
                        <article>
                            <span>03</span>
                            <div>
                                <b>Keep data tables understandable</b>
                                <p>
                                    Use real table headers and scope where needed, then check the
                                    table at narrow widths.
                                </p>
                            </div>
                            <FiTable aria-hidden="true" />
                        </article>
                        <article>
                            <span>04</span>
                            <div>
                                <b>Pair media with its caption</b>
                                <p>
                                    Use figure and figcaption when a caption belongs to a specific
                                    image or illustration.
                                </p>
                            </div>
                            <FiEye aria-hidden="true" />
                        </article>
                    </div>
                </section>

                <section className={styles.practice}>
                    <div className={styles.practiceIcon}>
                        <FiLayers aria-hidden="true" />
                    </div>
                    <div>
                        <p className={styles.sectionLabel}>MINI PRACTICE</p>
                        <h2>Make a short report easier to scan.</h2>
                        <p>
                            Start with a page title, add two levels of headings, place one
                            responsive image with a caption, and show three comparable values in a
                            table. Check the reading order and narrow-screen layout.
                        </p>
                    </div>
                    <div className={styles.practiceChecks}>
                        <span>
                            <FiCheck aria-hidden="true" /> Clear hierarchy
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Useful image text
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Readable data
                        </span>
                    </div>
                </section>

                <nav className={styles.nextNavigation} aria-label="Content section navigation">
                    <NavLink to="/layout">
                        <span>
                            <small>RELATED SECTION</small>
                            <b>Layout</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                    <a
                        href="https://getbootstrap.com/docs/5.3/content/typography/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <span>
                            <small>OFFICIAL REFERENCE</small>
                            <b>Bootstrap content</b>
                        </span>
                        <FiExternalLink aria-hidden="true" />
                    </a>
                </nav>
            </div>
        </main>
    );
};

export default Page;
