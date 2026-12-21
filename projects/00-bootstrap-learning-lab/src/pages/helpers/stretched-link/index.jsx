import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiBookOpen,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiInfo,
    FiLayers,
    FiLink,
    FiMousePointer,
    FiPackage,
    FiShield,
    FiTarget,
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

const cardCode = [
    '<article class="card position-relative">',
    '  <div class="card-body">',
    '    <h2 class="card-title">Read the guide</h2>',
    '    <p class="card-text">A quick introduction to the topic.</p>',
    '    <a class="stretched-link" href="/guide">',
    "      Open the Bootstrap guide",
    "    </a>",
    "  </div>",
    "</article>",
].join("\n");

const customCode = [
    '<article class="resource-card position-relative">',
    '  <img src="/images/lesson.jpg" alt="A laptop displaying a lesson">',
    '  <div class="resource-copy">',
    "    <h2>Explore the lesson</h2>",
    "    <p>Review examples and practice activities.</p>",
    '    <a class="stretched-link" href="/lessons/layout">',
    "      View layout lesson",
    "    </a>",
    "  </div>",
    "</article>",
].join("\n");

const pitfallsCode = [
    "/* The parent should establish the containing block. */",
    ".resource-card { position: relative; }",
    "",
    "/* Avoid positioning the link itself, which can",
    "   shrink the pseudo-element to the link bounds. */",
    ".stretched-link { position: relative; }",
].join("\n");

const exercises = [
    {
        question: "What does stretched-link change?",
        answer: "It adds an absolutely positioned pseudo-element to the anchor. That pseudo-element expands the pointer target to the link's containing block, commonly the nearest positioned ancestor.",
    },
    {
        question: "Why does the parent often need position-relative?",
        answer: "The pseudo-element needs a containing block to measure its bounds. Setting position-relative on the card or custom component makes the stretched area stop at that component.",
    },
    {
        question:
            "Why does stretched-link work on a Bootstrap card without another positioning class?",
        answer: "Bootstrap cards are positioned relative by default, so the stretched pseudo-element can use the card as its containing block.",
    },
    {
        question: "What happens if you apply position-relative to the link itself?",
        answer: "The link can become its own containing block. Its pseudo-element may then stretch only across the link instead of across the card.",
    },
    {
        question: "Can a card with stretched-link contain several other links?",
        answer: "It is usually a poor fit. The stretched pseudo-element can overlap other targets and make pointer behavior confusing. Prefer one main link per card or use carefully tested layering when separate actions are essential.",
    },
    {
        question: "Can a stretched link make a whole card keyboard accessible?",
        answer: "The anchor remains one normal keyboard focus target. The stretched area enlarges the pointer and touch target, but it does not turn every card child into a separate control.",
    },
    {
        question: "Why can transform or filter affect the stretched area?",
        answer: "Some CSS properties create containing blocks. The pseudo-element may use that element as its positioning reference, so its area can be smaller than expected.",
    },
    {
        question: "Should you use a stretched link in a table row?",
        answer: "Bootstrap notes that stretched links cannot be mixed with most table elements because of CSS positioning rules. Use a normal link or a table pattern designed for row actions.",
    },
];

const StretchedLinkPage = () => {
    const [isStretched, setIsStretched] = useState(true);
    const [showBounds, setShowBounds] = useState(false);
    const linkClass = isStretched ? styles.demoStretchedLink : styles.demoNormalLink;

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/helpers">Helpers</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Stretched link</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> HELPERS / STRETCHED LINK
                        </p>
                        <h1>Make the whole card lead to one clear destination.</h1>
                        <p className={styles.heroText}>
                            Bootstrap's <code>stretched-link</code> helper expands a link's
                            clickable area across its containing block. It is useful for cards and
                            resource tiles when one destination should own the whole surface.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#stretched-link-playground">
                                Try the clickable card <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/helpers/stretched-link/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official Bootstrap guide <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div className={styles.heroVisual}>
                        <div className={styles.visualTop}>
                            <span>
                                <i /> CLICKABLE SURFACE
                            </span>
                            <FiTarget aria-hidden="true" />
                        </div>
                        <div className={styles.heroCard}>
                            <span className={styles.heroIcon}>
                                <FiBookOpen aria-hidden="true" />
                            </span>
                            <div>
                                <small>RESOURCE / GUIDE</small>
                                <b>Learn the layout basics</b>
                                <p>One link can make the card surface easier to activate.</p>
                            </div>
                            <FiArrowRight className={styles.heroArrow} aria-hidden="true" />
                        </div>
                        <div className={styles.visualFoot}>
                            <span>ONE LINK / BIG TARGET</span>
                            <b>Clear destination</b>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>One anchor can cover more space than its text.</h2>
                    </div>
                    <p className={styles.introText}>
                        The helper adds a transparent pseudo-element over a larger containing block.
                        The visible anchor text remains the accessible link and destination. Give
                        that link a clear label, and use the helper only when the whole component
                        should lead to the same place.
                    </p>
                </section>

                <section className={styles.playgroundSection} id="stretched-link-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / INTERACTIVE PLAYGROUND</p>
                            <h2>Compare a text link with a stretched link.</h2>
                        </div>
                        <p>
                            Turn the helper on or off and inspect the link area. In either state,
                            the anchor stays the same one keyboard target.
                        </p>
                    </div>
                    <div className={styles.playground}>
                        <div className={styles.controls}>
                            <div className={styles.controlHeading}>
                                <FiMousePointer aria-hidden="true" />
                                <b>Clickable area</b>
                                <span>LIVE</span>
                            </div>
                            <label className={styles.toggleControl}>
                                <input
                                    type="checkbox"
                                    checked={isStretched}
                                    onChange={(event) => setIsStretched(event.target.checked)}
                                />
                                <span>
                                    <b>Stretch the link across the card</b>
                                    <small>Turn off to make only the link text clickable.</small>
                                </span>
                            </label>
                            <label className={styles.toggleControl}>
                                <input
                                    type="checkbox"
                                    checked={showBounds}
                                    onChange={(event) => setShowBounds(event.target.checked)}
                                />
                                <span>
                                    <b>Show the link bounds</b>
                                    <small>
                                        Outline the area covered by the link pseudo-element.
                                    </small>
                                </span>
                            </label>
                            <div className={styles.focusHint}>
                                <FiInfo aria-hidden="true" />
                                <p>
                                    Use Tab to focus the link. It remains one normal link even when
                                    its clickable area is stretched.
                                </p>
                            </div>
                            <div className={styles.stateLegend}>
                                <span>
                                    <i className={styles.legendLink} /> Link text
                                </span>
                                <span>
                                    <i className={styles.legendOverlay} /> Stretched area
                                </span>
                            </div>
                        </div>
                        <div className={styles.previewColumn}>
                            <div className={styles.previewHeader}>
                                <span>RESOURCE CARD</span>
                                <span>{isStretched ? "FULL CARD TARGET" : "TEXT TARGET ONLY"}</span>
                            </div>
                            <div
                                className={`${styles.demoCard} ${isStretched ? styles.demoCardStretched : ""} ${showBounds && isStretched ? styles.showBounds : ""}`}
                            >
                                <div className={styles.demoImage}>
                                    <FiPackage aria-hidden="true" />
                                    <span>GUIDE / 08 MIN READ</span>
                                </div>
                                <div className={styles.demoCardBody}>
                                    <small>LAYOUT FUNDAMENTALS</small>
                                    <h3>Build a page that adapts.</h3>
                                    <p>
                                        Learn how containers and grids help content fit different
                                        screens.
                                    </p>
                                    <a
                                        className={linkClass}
                                        href="#stretched-link-playground"
                                        onClick={(event) => event.preventDefault()}
                                    >
                                        Read the responsive layout guide{" "}
                                        <FiArrowRight aria-hidden="true" />
                                    </a>
                                </div>
                            </div>
                            <div className={styles.previewCaption}>
                                <FiInfo aria-hidden="true" /> Try clicking the card surface, then
                                tab to the visible link label.
                            </div>
                        </div>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            The demo prevents navigation so you can inspect the target area. In your
                            project, give the anchor its real destination and keep only one main
                            stretched link in a card.
                        </p>
                    </div>
                </section>

                <section className={styles.conceptSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / ADD THE HELPER</p>
                            <h2>Give the link a positioned parent.</h2>
                        </div>
                        <p>
                            Add <code>stretched-link</code> to the anchor. Make the intended card or
                            component a containing block with <code>position-relative</code> if it
                            does not already have positioning.
                        </p>
                    </div>
                    <div className={styles.conceptGrid}>
                        <article className={styles.conceptCard}>
                            <span>01</span>
                            <FiLink aria-hidden="true" />
                            <h3>Keep one real anchor</h3>
                            <p>
                                Use a normal link with a meaningful <code>href</code> and
                                descriptive text.
                            </p>
                        </article>
                        <article className={styles.conceptCard}>
                            <span>02</span>
                            <FiLayers aria-hidden="true" />
                            <h3>Set the containing block</h3>
                            <p>
                                Put <code>position-relative</code> on the card or component that
                                should be clickable.
                            </p>
                        </article>
                        <article className={styles.conceptCard}>
                            <span>03</span>
                            <FiTarget aria-hidden="true" />
                            <h3>Stretch the target</h3>
                            <p>
                                Add <code>stretched-link</code> to let its pseudo-element cover that
                                parent area.
                            </p>
                        </article>
                    </div>
                    <CodeBlock label="A Bootstrap card with one stretched link">
                        {cardCode}
                    </CodeBlock>
                    <CodeBlock label="The same pattern on a custom resource card">
                        {customCode}
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Bootstrap cards already use relative positioning, so the card can
                            contain the stretched target. For custom components, add the positioning
                            utility to the correct parent so the hit area does not spread across a
                            larger section.
                        </p>
                    </div>
                </section>

                <section className={styles.parentSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / FIND THE CONTAINING BLOCK</p>
                            <h2>The nearest containing block sets the link area.</h2>
                        </div>
                        <p>
                            Positioning, transforms, and a few other CSS properties can create
                            containing blocks. If the link covers the wrong area, inspect its
                            ancestors.
                        </p>
                    </div>
                    <div className={styles.parentGrid}>
                        <article className={styles.parentCard}>
                            <span className={styles.parentLabel}>INTENDED PARENT</span>
                            <div className={styles.parentSurface}>
                                <FiBookOpen aria-hidden="true" />
                                <b>Card is position-relative</b>
                                <small>The pseudo-element reaches to the card edges.</small>
                                <a
                                    href="#stretched-link-playground"
                                    onClick={(event) => event.preventDefault()}
                                >
                                    Open the lesson <FiArrowRight aria-hidden="true" />
                                </a>
                            </div>
                            <p>
                                Put positioning on the component whose full area should activate the
                                link.
                            </p>
                        </article>
                        <article className={styles.parentCard}>
                            <span className={styles.parentLabel}>LINK BECOMES ITS OWN PARENT</span>
                            <div className={styles.linkSurface}>
                                <p>
                                    This link has position-relative, so the pseudo-element can be
                                    limited to the anchor.
                                </p>
                                <a
                                    href="#stretched-link-playground"
                                    onClick={(event) => event.preventDefault()}
                                >
                                    Only this link area <FiArrowRight aria-hidden="true" />
                                </a>
                            </div>
                            <p>
                                A containing block on the anchor itself can prevent the desired
                                stretch.
                            </p>
                        </article>
                    </div>
                    <CodeBlock label="Keep the positioned parent on the component">
                        {pitfallsCode}
                    </CodeBlock>
                </section>

                <section className={styles.patternSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / WHERE IT FITS</p>
                            <h2>Use it for one main action, not every control.</h2>
                        </div>
                        <p>
                            A stretched link works well when a card represents a single destination.
                            Multiple independent actions usually need their own separate targets.
                        </p>
                    </div>
                    <div className={styles.patternGrid}>
                        <article className={styles.patternCard}>
                            <span>GOOD FIT</span>
                            <FiBookOpen aria-hidden="true" />
                            <h3>Article cards</h3>
                            <p>
                                The card title and summary describe one article. The whole surface
                                can link to that article.
                            </p>
                            <div className={styles.patternLink}>
                                Read article <FiArrowRight aria-hidden="true" />
                            </div>
                        </article>
                        <article className={styles.patternCard}>
                            <span>GOOD FIT</span>
                            <FiPackage aria-hidden="true" />
                            <h3>Resource tiles</h3>
                            <p>
                                A download or guide tile has one clear destination and a useful
                                visible link label.
                            </p>
                            <div className={styles.patternLink}>
                                Get the resource <FiArrowRight aria-hidden="true" />
                            </div>
                        </article>
                        <article className={styles.patternCard}>
                            <span>USE ANOTHER PATTERN</span>
                            <FiLayers aria-hidden="true" />
                            <h3>Several card actions</h3>
                            <p>
                                If users need separate View, Edit, and Delete actions, keep each
                                control separate and avoid one overlay covering the others.
                            </p>
                            <div className={styles.separateActions}>
                                <i>View</i>
                                <i>Edit</i>
                                <i>Delete</i>
                            </div>
                        </article>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / ACCESSIBILITY AND INTERACTION</p>
                            <h2>Make the link understandable before it is clicked.</h2>
                        </div>
                        <p>
                            A larger target can be useful, but it does not add a label or create new
                            keyboard targets for the other card content.
                        </p>
                    </div>
                    <div className={styles.accessGrid}>
                        <div className={styles.accessChecklist}>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Write descriptive anchor text</b>
                                    <small>
                                        Say where the link goes, such as “Read the responsive layout
                                        guide.”
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Use one main stretched link per surface</b>
                                    <small>
                                        Overlapping links and buttons can produce confusing hit
                                        areas.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Keep the anchor visible and focusable</b>
                                    <small>
                                        The stretched area does not replace the normal keyboard
                                        link.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Avoid wrapping controls inside the stretched area</b>
                                    <small>
                                        Do not place other buttons, links, or inputs under its
                                        overlay.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Check focus visibility and contrast</b>
                                    <small>
                                        The link label and focused card should be easy to identify.
                                    </small>
                                </span>
                            </div>
                        </div>
                        <aside className={styles.accessNote}>
                            <FiShield aria-hidden="true" />
                            <b>A bigger target needs the same clear name.</b>
                            <p>
                                Only the anchor is announced as a link. Its visible text should
                                describe the destination, even when the whole component can be
                                clicked.
                            </p>
                        </aside>
                    </div>
                    <div className={styles.compareGrid}>
                        <div>
                            <span>GOOD / SINGLE DESTINATION</span>
                            <b>One link spans one resource card</b>
                            <small>One clear link label, one logical keyboard target.</small>
                        </div>
                        <div>
                            <span>AVOID / OVERLAPPING ACTIONS</span>
                            <b>One stretched area covers several controls</b>
                            <small>
                                Separate actions become difficult to reach and understand.
                            </small>
                        </div>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check your stretched-link decisions.</h2>
                        </div>
                        <p>
                            Think through the containing block and interaction first, then open the
                            answer.
                        </p>
                    </div>
                    <div className={styles.exerciseList}>
                        {exercises.map((exercise, index) => (
                            <details className={styles.exercise} key={exercise.question}>
                                <summary>
                                    <span className={styles.exerciseIndex}>
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                    <span>{exercise.question}</span>
                                    <FiArrowDown aria-hidden="true" />
                                </summary>
                                <p>{exercise.answer}</p>
                            </details>
                        ))}
                    </div>
                </section>

                <section className={styles.challengeSection}>
                    <div className={styles.challengeIntro}>
                        <span className={styles.challengeIcon}>
                            <FiTarget aria-hidden="true" />
                        </span>
                        <p className={styles.eyebrow}>BUILD IT / MINI CHALLENGE</p>
                        <h2>Create a course resource card.</h2>
                        <p>
                            Build one card with an image, a course title, a short summary, a
                            duration, and one “View course” link. Make the whole card clickable
                            without changing the keyboard reading order.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE SOLUTION</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                        <ol>
                            <li>
                                Use an article or card with <code>position-relative</code> so it
                                establishes the intended containing block.
                            </li>
                            <li>
                                Add one anchor with a real course URL and visible text such as{" "}
                                <code>View the course outline</code>.
                            </li>
                            <li>
                                Apply <code>stretched-link</code> to that anchor.
                            </li>
                            <li>
                                Do not put a separate button, link, or form control inside the
                                covered area.
                            </li>
                            <li>
                                Use suitable alt text for an informative image, or empty alt text if
                                the image is decorative.
                            </li>
                            <li>
                                Tab to the anchor and confirm the focused state identifies the card
                                link and its accessible name.
                            </li>
                        </ol>
                        <p>
                            If the card needs independent actions, give each action its own control
                            and do not stretch one link over all of them.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Stretch one clear link to one intentional parent.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" /> Add <code>stretched-link</code> to a
                            normal anchor.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Set the intended parent as the containing
                            block.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Use it for one main destination on a card
                            or resource surface.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Keep visible, descriptive link text and
                            keyboard focus.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Avoid overlapping buttons, links, inputs,
                            and most table elements.
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Helper topic navigation">
                    <NavLink to="/helpers/stacks">
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>
                                <FiArrowLeft aria-hidden="true" /> Stacks
                            </b>
                        </span>
                    </NavLink>
                    <NavLink to="/helpers/text-truncation">
                        <span>
                            <small>UP NEXT</small>
                            <b>
                                Text truncation <FiArrowRight aria-hidden="true" />
                            </b>
                        </span>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default StretchedLinkPage;
