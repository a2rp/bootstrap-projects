import { useState } from "react";
import {
    FiArrowDown,
    FiArrowRight,
    FiBookmark,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiImage,
    FiInfo,
    FiLayers,
    FiMapPin,
    FiPackage,
    FiStar,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const CodeBlock = ({ label, children }) => (
    <div className={styles.codeBlock}>
        <div className={styles.codeHeader}>
            <span>{label}</span>
            <FiCode aria-hidden="true" />
        </div>
        <pre>
            <code>{children}</code>
        </pre>
    </div>
);

const basicCode = [
    '<article class="card">',
    '  <div class="card-body">',
    '    <h2 class="card-title">Workspace planning</h2>',
    '    <p class="card-text">Organize a project into clear steps.</p>',
    '    <a href="/guides/planning" class="btn btn-primary">',
    "      Read the guide",
    "    </a>",
    "  </div>",
    "</article>",
].join("\n");

const imageCode = [
    '<article class="card">',
    '  <img src="/images/workspace.jpg" class="card-img-top"',
    '    alt="A team planning tasks around a table">',
    '  <div class="card-body">',
    '    <h2 class="card-title">Plan a project</h2>',
    '    <p class="card-text">A short description of the guide.</p>',
    "  </div>",
    "</article>",
].join("\n");

const headerFooterCode = [
    '<article class="card">',
    '  <div class="card-header">WORKSPACE GUIDE</div>',
    '  <div class="card-body">',
    '    <h2 class="card-title">Prepare a project brief</h2>',
    '    <p class="card-text">Align the team on goals and scope.</p>',
    "  </div>",
    '  <div class="card-footer text-body-secondary">Updated today</div>',
    "</article>",
].join("\n");

const listCode = [
    '<article class="card">',
    '  <h2 class="card-header">Project checklist</h2>',
    '  <ul class="list-group list-group-flush">',
    '    <li class="list-group-item">Define the audience</li>',
    '    <li class="list-group-item">Write the first draft</li>',
    '    <li class="list-group-item">Review the content</li>',
    "  </ul>",
    "</article>",
].join("\n");

const gridCode = [
    '<div class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4">',
    '  <div class="col"><article class="card h-100">',
    '    <div class="card-body">...</div>',
    "  </article></div>",
    '  <div class="col"><article class="card h-100">',
    '    <div class="card-body">...</div>',
    "  </article></div>",
    '  <div class="col"><article class="card h-100">',
    '    <div class="card-body">...</div>',
    "  </article></div>",
    "</div>",
].join("\n");

const exercises = [
    {
        title: "Build a simple card with a title and action",
        answer: "Use a card container with a card-body. Add a heading with card-title, a short paragraph with card-text, and an action. Use a button for an action and an anchor for navigation.",
    },
    {
        title: "Add a meaningful photo to a card",
        answer: 'Place an img with class card-img-top before the card-body. Write concise alt text that describes the useful information in the image. Use alt="" if the image is purely decorative and conveys nothing not already in the text.',
    },
    {
        title: "Create three equal-height cards in a responsive grid",
        answer: "Use a Bootstrap row with responsive row-cols classes and a col for each card. Add h-100 to each card so the cards fill their row height. Use g-* utilities to set the gutter.",
    },
    {
        title: "Add a card header and footer",
        answer: "Place a card-header before the card-body and a card-footer after it. Keep the main heading inside the body and use the footer for supporting metadata such as an update date.",
    },
    {
        title: "Make part of a card reveal extra details",
        answer: "Keep a real button in the card. Give it aria-expanded and aria-controls that point to the details region id. Update aria-expanded as the region opens or closes. Do not make the entire card a fake button when it contains several controls.",
    },
];

const Cards = () => {
    const [detailsOpen, setDetailsOpen] = useState(false);
    const [saved, setSaved] = useState(false);

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/components">Components</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Cards</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> COMPONENTS / 07
                        </p>
                        <h1>Build a useful surface for a piece of content.</h1>
                        <p className={styles.heroText}>
                            Cards collect related content into a flexible container. Compose a card
                            from a header, image, body, list, and footer, then place it in a
                            responsive layout that fits the page.
                        </p>
                        <div className={styles.heroActions}>
                            <a href="#card-basics" className={styles.primaryAction}>
                                Explore cards <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/components/card/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official documentation <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div className={styles.heroVisual}>
                        <div className={styles.visualTop}>
                            <span>CONTENT CARD</span>
                            <span>IMAGE + DETAILS</span>
                        </div>
                        <div className={styles.featureCard}>
                            <div className={styles.artwork} aria-hidden="true">
                                <span className={styles.sun} />
                                <span className={styles.hillBack} />
                                <span className={styles.hillFront} />
                                <span className={styles.artLabel}>FIELD NOTES / 01</span>
                            </div>
                            <div className={styles.featureBody}>
                                <span className={styles.category}>DESIGN GUIDE</span>
                                <h2>Shape a focused workspace</h2>
                                <p>
                                    Small, practical ideas for organizing a calm place to do
                                    meaningful work.
                                </p>
                                <div>
                                    <span>
                                        <FiMapPin aria-hidden="true" /> 6 min read
                                    </span>
                                    <button
                                        type="button"
                                        aria-label={
                                            saved ? "Remove guide from saved items" : "Save guide"
                                        }
                                        aria-pressed={saved}
                                        className={saved ? styles.savedIcon : ""}
                                        onClick={() => setSaved((value) => !value)}
                                    >
                                        <FiBookmark aria-hidden="true" />
                                    </button>
                                </div>
                            </div>
                        </div>
                        <p className={styles.heroFoot}>
                            <FiInfo aria-hidden="true" /> The card groups content. Its buttons and
                            links keep their own purpose.
                        </p>
                    </div>
                </header>

                <section className={styles.introSection} id="card-basics">
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>A card is a container, not a content strategy.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            Bootstrap cards are flexible containers for related content. The{" "}
                            <code>.card</code> class supplies a border and a flexible layout, while{" "}
                            <code>.card-body</code> adds padded space for the main content.
                        </p>
                        <p>
                            Cards have no fixed width or margin by default. Let the parent layout
                            decide their width and spacing. Use headings and meaningful labels to
                            make the content structure clear.
                        </p>
                    </div>
                    <div className={styles.anatomy}>
                        <span>
                            <b>.card</b>
                            <small>outer container</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>.card-body</b>
                            <small>padded main content</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>title + text + action</b>
                            <small>useful content hierarchy</small>
                        </span>
                    </div>
                </section>

                <section className={styles.basicSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / BASIC CARD</p>
                            <h2>Start with a title, useful text, and one next step.</h2>
                        </div>
                        <p>
                            Use card-title and card-text for common content. Add a link or button
                            only when there is a real destination or action.
                        </p>
                    </div>
                    <div className={styles.basicGrid}>
                        <article className={styles.basicCard}>
                            <div className={styles.cardBody}>
                                <span className={styles.cardKicker}>PROJECT GUIDE</span>
                                <h3 className={styles.cardTitle}>Plan the first milestone</h3>
                                <p className={styles.cardText}>
                                    Turn a broad goal into a small, reviewable result that the team
                                    can finish this week.
                                </p>
                                <a
                                    className={styles.cardAction}
                                    href="https://getbootstrap.com/docs/5.3/components/card/"
                                >
                                    Explore card docs <FiArrowRight aria-hidden="true" />
                                </a>
                            </div>
                        </article>
                        <CodeBlock label="Basic card structure">{basicCode}</CodeBlock>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            The card itself does not become interactive just because it has a border
                            and hover style. Keep links and buttons as separate, genuine controls.
                        </p>
                    </div>
                </section>

                <section className={styles.contentSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / CONTENT BUILDING BLOCKS</p>
                            <h2>Mix the parts your content needs.</h2>
                        </div>
                        <p>
                            Cards can include body text, links, list groups, headers, footers, and
                            media. Choose a few relevant parts instead of filling every card with
                            every available element.
                        </p>
                    </div>
                    <div className={styles.contentGrid}>
                        <article className={styles.compositionCard}>
                            <div className={styles.cardHeader}>
                                <span>WEEKLY PLAN</span>
                                <FiCheck aria-hidden="true" />
                            </div>
                            <div className={styles.cardBody}>
                                <h3 className={styles.cardTitle}>A simple review checklist</h3>
                                <p className={styles.cardText}>
                                    Track the next small steps before sharing your work.
                                </p>
                            </div>
                            <ul className={styles.cardList}>
                                <li>
                                    <span>01</span> Confirm the goal
                                </li>
                                <li>
                                    <span>02</span> Review the draft
                                </li>
                                <li>
                                    <span>03</span> Share the result
                                </li>
                            </ul>
                            <div className={styles.cardFooter}>Updated this morning</div>
                        </article>
                        <div className={styles.contentNotes}>
                            <article>
                                <span className={styles.noteIcon}>
                                    <FiLayers aria-hidden="true" />
                                </span>
                                <div>
                                    <b>Header</b>
                                    <p>Identify a card group or add brief metadata.</p>
                                </div>
                            </article>
                            <article>
                                <span className={styles.noteIcon}>
                                    <FiPackage aria-hidden="true" />
                                </span>
                                <div>
                                    <b>Body</b>
                                    <p>Keep the main heading and explanation together.</p>
                                </div>
                            </article>
                            <article>
                                <span className={styles.noteIcon}>
                                    <FiCheck aria-hidden="true" />
                                </span>
                                <div>
                                    <b>List and footer</b>
                                    <p>
                                        Use a list for related items and the footer for secondary
                                        details.
                                    </p>
                                </div>
                            </article>
                        </div>
                    </div>
                    <div className={styles.codeColumns}>
                        <CodeBlock label="Header and footer">{headerFooterCode}</CodeBlock>
                        <CodeBlock label="Flush list group">{listCode}</CodeBlock>
                    </div>
                </section>

                <section className={styles.mediaSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / IMAGES AND OVERLAYS</p>
                            <h2>Add media only when it helps explain the card.</h2>
                        </div>
                        <p>
                            Use card-img-top or card-img-bottom for a framed image. Write useful alt
                            text when the image adds information. An image overlay is a different
                            composition and needs contrast behind its text.
                        </p>
                    </div>
                    <div className={styles.mediaGrid}>
                        <article className={styles.imageCard}>
                            <div
                                className={styles.imageArtwork}
                                role="img"
                                aria-label="Abstract warm landscape illustration used as a guide cover"
                            >
                                <span className={styles.imageSun} />
                                <span className={styles.imageShapeBack} />
                                <span className={styles.imageShapeFront} />
                                <small>WORKSPACE / FIELD GUIDE</small>
                            </div>
                            <div className={styles.cardBody}>
                                <span className={styles.cardKicker}>IMAGE TOP</span>
                                <h3 className={styles.cardTitle}>Prepare your workspace</h3>
                                <p className={styles.cardText}>
                                    A short caption tells the reader what this guide will help them
                                    do.
                                </p>
                            </div>
                        </article>
                        <article className={styles.overlayCard}>
                            <div
                                className={styles.overlayArtwork}
                                role="img"
                                aria-label="Dark abstract landscape illustration behind card text"
                            >
                                <span className={styles.overlayGlow} />
                                <span className={styles.overlayRidge} />
                                <span className={styles.overlayCopy}>
                                    <small>COLLECTION / 03</small>
                                    <b>Ideas worth keeping</b>
                                    <span>Explore a set of thoughtful starting points.</span>
                                </span>
                            </div>
                            <div className={styles.cardFooter}>
                                Text sits over the image with a dark contrast layer.
                            </div>
                        </article>
                    </div>
                    <CodeBlock label="Image with meaningful alternative text">
                        {imageCode}
                    </CodeBlock>
                </section>

                <section className={styles.interactiveSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / INTERACTION IN A CARD</p>
                            <h2>Keep the action separate from the container.</h2>
                        </div>
                        <p>
                            A card can contain a disclosure button or a save action. Give each
                            control an accessible name and state. Do not make a whole multi-action
                            card one giant clickable element.
                        </p>
                    </div>
                    <div className={styles.interactiveGrid}>
                        <article className={styles.interactiveCard}>
                            <div className={styles.interactiveTop}>
                                <span className={styles.cardKicker}>GUIDE / 6 MINUTES</span>
                                <button
                                    type="button"
                                    className={saved ? styles.savedIcon : ""}
                                    aria-label={
                                        saved ? "Remove guide from saved items" : "Save guide"
                                    }
                                    aria-pressed={saved}
                                    onClick={() => setSaved((value) => !value)}
                                >
                                    <FiBookmark aria-hidden="true" />
                                </button>
                            </div>
                            <h3 className={styles.cardTitle}>Create a practical project brief</h3>
                            <p className={styles.cardText}>
                                Write down the audience, goal, constraints, and first milestone
                                before building.
                            </p>
                            <button
                                type="button"
                                className={styles.disclosureButton}
                                aria-expanded={detailsOpen}
                                aria-controls="brief-details"
                                onClick={() => setDetailsOpen((value) => !value)}
                            >
                                {detailsOpen ? "Hide guide details" : "Show guide details"}
                                <FiArrowDown aria-hidden="true" />
                            </button>
                            <div
                                id="brief-details"
                                className={styles.extraDetails}
                                hidden={!detailsOpen}
                            >
                                <b>Inside this guide</b>
                                <p>
                                    Use a one-page outline, agree on a measurable outcome, and list
                                    any decisions that still need an owner.
                                </p>
                            </div>
                            <p className={styles.interactiveStatus} aria-live="polite">
                                {saved ? "Guide saved." : "Guide not saved."}
                            </p>
                        </article>
                        <CodeBlock label="A disclosure button with state">
                            {[
                                '<article class="card">',
                                '  <div class="card-body">',
                                '    <h2 class="card-title">Project brief</h2>',
                                '    <button type="button" aria-expanded="false"',
                                '      aria-controls="brief-details">Show guide details</button>',
                                '    <div id="brief-details" hidden>...</div>',
                                "  </div>",
                                "</article>",
                            ].join("\n")}
                        </CodeBlock>
                    </div>
                </section>

                <section className={styles.layoutSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / RESPONSIVE CARD LAYOUTS</p>
                            <h2>Use the grid to arrange cards across breakpoints.</h2>
                        </div>
                        <p>
                            Cards fill their parent by default. Place them in columns, set
                            responsive column counts, and use h-100 when cards in a row should share
                            equal height.
                        </p>
                    </div>
                    <div className={styles.layoutPreview}>
                        <article>
                            <span className={styles.layoutNumber}>01</span>
                            <b>Define the goal</b>
                            <p>Agree what the card should help people decide or do.</p>
                        </article>
                        <article>
                            <span className={styles.layoutNumber}>02</span>
                            <b>Choose the content</b>
                            <p>Keep the most useful detail and remove repeated copy.</p>
                        </article>
                        <article>
                            <span className={styles.layoutNumber}>03</span>
                            <b>Set the next step</b>
                            <p>Make the link or button label specific to its outcome.</p>
                        </article>
                    </div>
                    <CodeBlock label="Responsive columns with equal-height cards">
                        {gridCode}
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            For equal-height cards with actions aligned at the bottom, make the card
                            body a flex column and use mt-auto on the action area. Keep content
                            order logical when columns stack on small screens.
                        </p>
                    </div>
                </section>

                <section className={styles.stylesSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>06 / COLOR, BORDERS, AND ALIGNMENT</p>
                            <h2>Use decoration to support the content hierarchy.</h2>
                        </div>
                        <p>
                            Background and border variants can distinguish categories or themes.
                            Text alignment can center a compact card, but body copy is usually
                            easier to read when left aligned.
                        </p>
                    </div>
                    <div className={styles.styleGrid}>
                        <article className={styles.tintCard}>
                            <span className={styles.cardKicker}>CALM / INFO</span>
                            <h3>Keep the useful detail</h3>
                            <p>
                                A tinted background can distinguish a supporting note from the main
                                card.
                            </p>
                            <span className={styles.styleTag}>soft background</span>
                        </article>
                        <article className={styles.borderCard}>
                            <span className={styles.cardKicker}>PRIORITY / FEATURED</span>
                            <h3>Emphasize one item</h3>
                            <p>
                                A stronger border can create hierarchy without adding another color
                                block.
                            </p>
                            <span className={styles.styleTag}>accent border</span>
                        </article>
                        <article className={styles.quoteCard}>
                            <FiStar aria-hidden="true" />
                            <blockquote>“Make the next step easy to see.”</blockquote>
                            <p>
                                Use color and text together so meaning is not conveyed by decoration
                                alone.
                            </p>
                        </article>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.accessIcon}>
                        <FiCheck aria-hidden="true" />
                    </div>
                    <div className={styles.accessCopy}>
                        <p className={styles.eyebrow}>ACCESSIBILITY CHECK</p>
                        <h2>Make card content readable and controls predictable.</h2>
                        <p>
                            Use a logical heading level, descriptive links, meaningful image
                            alternatives, adequate contrast, and visible focus. A card has no
                            special accessible role by default, so choose article, section, or div
                            based on its content context.
                        </p>
                    </div>
                    <div className={styles.accessList}>
                        <span>
                            <FiCheck aria-hidden="true" /> Use headings in order
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Describe informative images
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Keep actions distinct
                        </span>
                    </div>
                </section>

                <section className={styles.practiceSection}>
                    <div className={styles.practiceHeader}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check your card composition.</h2>
                            <p>Think through the content and layout, then reveal the answer.</p>
                        </div>
                        <span className={styles.practiceCount}>05 EXERCISES</span>
                    </div>
                    <div className={styles.exerciseList}>
                        {exercises.map((exercise, index) => (
                            <details key={exercise.title}>
                                <summary>
                                    <span>{String(index + 1).padStart(2, "0")}</span>
                                    {exercise.title}
                                </summary>
                                <p>
                                    <strong>Answer:</strong> {exercise.answer}
                                </p>
                            </details>
                        ))}
                    </div>
                </section>

                <section className={styles.challengeSection}>
                    <div className={styles.challengeHeader}>
                        <div>
                            <p className={styles.eyebrow}>CHALLENGE / BUILD A RESOURCE CARD</p>
                            <h2>Present a short tutorial in a responsive card grid.</h2>
                            <p>
                                Create a card with a useful image, a category, a heading, a short
                                summary, reading time, and a link. Put three of these cards in
                                responsive columns and keep card heights aligned.
                            </p>
                        </div>
                        <span className={styles.challengeIcon}>
                            <FiImage aria-hidden="true" />
                        </span>
                    </div>
                    <div className={styles.challengeGrid}>
                        <article className={styles.solutionCard}>
                            <div
                                className={styles.solutionArtwork}
                                role="img"
                                aria-label="Abstract mountains at sunrise representing a tutorial cover"
                            >
                                <span />
                                <small>LEARNING / 04</small>
                            </div>
                            <div className={styles.cardBody}>
                                <span className={styles.cardKicker}>PRACTICAL GUIDE</span>
                                <h3 className={styles.cardTitle}>Make a plan you can finish</h3>
                                <p className={styles.cardText}>
                                    Break a large goal into a first milestone, a clear owner, and a
                                    review date.
                                </p>
                                <div className={styles.solutionBottom}>
                                    <span>5 min read</span>
                                    <a href="https://getbootstrap.com/docs/5.3/components/card/">
                                        Explore card docs <FiArrowRight aria-hidden="true" />
                                    </a>
                                </div>
                            </div>
                        </article>
                        <CodeBlock label="Challenge solution">
                            {[
                                '<div class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4">',
                                '  <div class="col">',
                                '    <article class="card h-100">',
                                '      <img src="/images/plan-cover.jpg" class="card-img-top"',
                                '        alt="Notebook with a project plan">',
                                '      <div class="card-body d-flex flex-column">',
                                '        <p class="text-body-secondary">PRACTICAL GUIDE</p>',
                                '        <h2 class="card-title">Make a plan you can finish</h2>',
                                '        <p class="card-text">Break a large goal into a first milestone.</p>',
                                '        <a class="btn btn-primary mt-auto" href="/guides/planning">',
                                "          Read guide",
                                "        </a>",
                                "      </div>",
                                "    </article>",
                                "  </div>",
                                "  <!-- Repeat a col for each related guide -->",
                                "</div>",
                            ].join("\n")}
                        </CodeBlock>
                    </div>
                    <p className={styles.challengeNote}>
                        <FiCheck aria-hidden="true" /> Each card has one clear title, a useful
                        summary, and a specific next step.
                    </p>
                </section>

                <section className={styles.referenceSection}>
                    <div>
                        <p className={styles.eyebrow}>KEEP LEARNING</p>
                        <h2>Explore content types and card layouts.</h2>
                        <p>
                            Bootstrap's card guide covers headers, footers, images, list groups,
                            sizing, horizontal cards, card groups, and responsive grid layouts.
                        </p>
                    </div>
                    <div className={styles.referenceLinks}>
                        <a
                            href="https://getbootstrap.com/docs/5.3/components/card/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Card documentation <FiExternalLink aria-hidden="true" />
                        </a>
                        <a
                            href="https://getbootstrap.com/docs/5.3/layout/grid/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Grid documentation <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </section>

                <nav className={styles.pageNavigation} aria-label="Components topic navigation">
                    <NavLink to="/components/button-group" className={styles.previousLink}>
                        <span>PREVIOUS TOPIC</span>
                        <b>
                            <FiArrowRight aria-hidden="true" /> Button group
                        </b>
                    </NavLink>
                    <NavLink to="/components/carousel" className={styles.nextLink}>
                        <span>NEXT TOPIC</span>
                        <b>
                            Carousel <FiArrowRight aria-hidden="true" />
                        </b>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default Cards;
