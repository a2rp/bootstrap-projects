import { useState } from "react";
import {
    FiActivity,
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiInfo,
    FiLayers,
    FiRefreshCw,
    FiShield,
    FiZap,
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
    '<div class="card" aria-busy="true">',
    '  <div class="card-body">',
    '    <span class="placeholder col-6" aria-hidden="true"></span>',
    '    <span class="placeholder col-8" aria-hidden="true"></span>',
    '    <span class="placeholder col-4" aria-hidden="true"></span>',
    "  </div>",
    "</div>",
    "",
    "<!-- Announce the loading state once, outside the skeleton -->",
    '<p role="status" class="visually-hidden">Loading article</p>',
].join("\n");

const variantsCode = [
    '<span class="placeholder placeholder-xs col-6"></span>',
    '<span class="placeholder placeholder-sm col-7"></span>',
    '<span class="placeholder col-8"></span>',
    '<span class="placeholder placeholder-lg col-5"></span>',
    "",
    "<!-- Animated placeholder styles -->",
    '<div class="placeholder-glow">...</div>',
    '<div class="placeholder-wave">...</div>',
    "",
    "<!-- A button-shaped placeholder -->",
    '<button class="btn btn-primary disabled placeholder col-4"',
    '  aria-hidden="true" tabindex="-1"></button>',
].join("\n");

const replacementCode = [
    "function ArticleCard({ loading, article }) {",
    "  if (loading) {",
    "    return (",
    '      <article className="card" aria-busy="true">',
    '        <div className="card-body placeholder-glow">',
    '          <span className="placeholder col-7" aria-hidden="true" />',
    '          <span className="placeholder col-10" aria-hidden="true" />',
    '          <span className="placeholder col-5" aria-hidden="true" />',
    "        </div>",
    '        <span role="status" className="visually-hidden">',
    "          Loading article",
    "        </span>",
    "      </article>",
    "    );",
    "  }",
    "",
    '  return <article className="card">{article.title}</article>;',
    "}",
].join("\n");

const exercises = [
    {
        question: "What does a placeholder communicate?",
        answer: "It indicates that content is being fetched or prepared and suggests the shape of the content that will appear. It is a temporary visual preview, not the content itself.",
    },
    {
        question: "How do you create a basic Bootstrap placeholder?",
        answer: "Add the placeholder class to an inline or block element, then use width utilities such as col-6 to set its length. Put the lines inside a layout or component surface that resembles the final content.",
    },
    {
        question: "What is the difference between placeholder-glow and placeholder-wave?",
        answer: "Both add motion to placeholder elements. The glow varies opacity while the wave moves a highlight across the placeholder. Use animation sparingly and consider reduced-motion preferences.",
    },
    {
        question: "How can you change placeholder size?",
        answer: "Use placeholder-xs, placeholder-sm, or placeholder-lg to change its height. Width utilities such as col-4 or w-75 control the horizontal length.",
    },
    {
        question: "Should screen readers announce every skeleton line?",
        answer: 'Usually no. Hide decorative skeleton shapes from assistive technology with aria-hidden="true", and provide one concise loading status for the content region. Avoid repeating a status for every card or line.',
    },
    {
        question: "What does aria-busy communicate?",
        answer: "It tells assistive technologies that a region is still being updated. Set it to true while loading and remove it or set it to false when the real content is ready.",
    },
    {
        question: "When should a placeholder be removed?",
        answer: "Replace it as soon as the real content is ready. Also provide an error or empty state if loading fails or there is nothing to show. A skeleton should not stay on screen indefinitely.",
    },
    {
        question: "When might a spinner be better than a skeleton?",
        answer: "A spinner can suit a small action or a short wait where there is no stable content layout to preview. A skeleton is useful when the shape of the incoming content is known. Choose the smallest clear loading treatment.",
    },
];

const PlaceholdersPage = () => {
    const [loaded, setLoaded] = useState(false);
    const [animation, setAnimation] = useState("glow");
    const [reducedMotion, setReducedMotion] = useState(false);
    const animationClass = animation === "wave" ? styles.wave : styles.glow;

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/components">Components</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Placeholders</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> COMPONENTS / PLACEHOLDERS
                        </p>
                        <h1>Show the shape of content while it arrives.</h1>
                        <p className={styles.heroText}>
                            Bootstrap placeholders give users a calm preview of a page or card while
                            real content loads. Learn width and size helpers, glow and wave
                            animations, accessible loading states, and how to replace skeletons with
                            real content.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#placeholder-preview">
                                Try the skeleton preview <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/components/placeholders/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official documentation <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="Illustration of a content card skeleton becoming an article"
                    >
                        <div className={styles.heroTop}>
                            <span>
                                <i /> READING ROOM
                            </span>
                            <FiActivity aria-hidden="true" />
                        </div>
                        <div className={styles.heroContent}>
                            <span className={styles.heroThumb}>
                                <FiLayers aria-hidden="true" />
                            </span>
                            <div>
                                <b />
                                <i />
                                <i />
                                <i />
                            </div>
                        </div>
                        <div className={styles.heroBottom}>
                            <span>PREVIEW WHILE DATA ARRIVES</span>
                            <FiArrowRight aria-hidden="true" />
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>A temporary outline of what is coming.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            A skeleton or placeholder occupies roughly the same space as the content
                            it will replace. This gives the page structure during loading and can
                            make the transition feel less abrupt.
                        </p>
                        <p>
                            Bootstrap provides the placeholder shape, width helpers, several
                            heights, and two animation styles. You decide when the loading state
                            begins and ends, and what to show if the request fails. Placeholders are
                            a small part of a complete loading experience.
                        </p>
                    </div>
                    <div className={styles.anatomy}>
                        <span>
                            <b>Loading starts</b>
                            <small>Keep the layout steady</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>Skeleton appears</b>
                            <small>Show content shape</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>Content replaces it</b>
                            <small>Or show an error state</small>
                        </span>
                    </div>
                </section>

                <section className={styles.previewSection} id="placeholder-preview">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>LIVE PREVIEW / CONTENT LOADING</p>
                            <h2>Switch between a skeleton and its content.</h2>
                        </div>
                        <p>
                            Try both animation styles, turn motion off, and load the article. The
                            preview is local and interactive so you can see the transition without
                            waiting for a network request.
                        </p>
                    </div>
                    <div className={styles.previewSurface}>
                        <div className={styles.previewToolbar}>
                            <span>
                                <span className={styles.liveDot} /> READING ROOM / FEATURED ARTICLE
                            </span>
                            <span>DEMO STATE</span>
                        </div>
                        <div className={styles.previewBody} aria-busy={!loaded}>
                            {!loaded ? (
                                <article
                                    className={`${styles.articleCard} ${animationClass} ${reducedMotion ? styles.noMotion : ""}`}
                                >
                                    <div className={styles.skeletonImage} aria-hidden="true">
                                        <span />
                                    </div>
                                    <div className={styles.skeletonText} aria-hidden="true">
                                        <i />
                                        <i />
                                        <i />
                                        <i />
                                        <i />
                                    </div>
                                </article>
                            ) : (
                                <article className={styles.articleCard}>
                                    <div className={styles.loadedImage}>
                                        <FiZap aria-hidden="true" />
                                        <span>FIELD NOTES / 04 MIN READ</span>
                                    </div>
                                    <div className={styles.loadedText}>
                                        <span className={styles.category}>DESIGN SYSTEMS</span>
                                        <h3>A good loading state keeps the page feeling steady.</h3>
                                        <p>
                                            Use a content-shaped preview when the final layout is
                                            predictable. Keep the message short, reserve the right
                                            amount of space, and replace the skeleton as soon as the
                                            article arrives.
                                        </p>
                                        <a href="#content-loading">
                                            Read the article <FiArrowRight aria-hidden="true" />
                                        </a>
                                    </div>
                                </article>
                            )}
                        </div>
                        {!loaded && (
                            <span className={styles.srOnly} role="status">
                                Loading featured article
                            </span>
                        )}
                        <div className={styles.previewActions}>
                            <div className={styles.animationPicker}>
                                <span>ANIMATION</span>
                                <button
                                    type="button"
                                    className={animation === "glow" ? styles.optionActive : ""}
                                    aria-pressed={animation === "glow"}
                                    onClick={() => setAnimation("glow")}
                                >
                                    Glow
                                </button>
                                <button
                                    type="button"
                                    className={animation === "wave" ? styles.optionActive : ""}
                                    aria-pressed={animation === "wave"}
                                    onClick={() => setAnimation("wave")}
                                >
                                    Wave
                                </button>
                                <button
                                    type="button"
                                    className={reducedMotion ? styles.optionActive : ""}
                                    aria-pressed={reducedMotion}
                                    onClick={() => setReducedMotion((value) => !value)}
                                >
                                    <FiShield aria-hidden="true" /> Motion off
                                </button>
                            </div>
                            <button
                                type="button"
                                className={styles.loadButton}
                                onClick={() => setLoaded((value) => !value)}
                            >
                                <FiRefreshCw aria-hidden="true" />{" "}
                                {loaded ? "Show skeleton" : "Load article"}
                            </button>
                        </div>
                    </div>
                    <CodeBlock label="Skeleton markup with one loading announcement">
                        {basicCode}
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            The skeleton shapes are decorative, so hide them from screen readers.
                            Announce the loading status once and mark the content region busy until
                            it is ready.
                        </p>
                    </div>
                </section>

                <section className={styles.shapeSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / SHAPE AND WIDTH</p>
                            <h2>Build skeletons from simple pieces.</h2>
                        </div>
                        <p>
                            A placeholder class gives an element its base shape. Add width utilities
                            to vary line lengths, and compose the elements inside your normal card,
                            list, or profile layout.
                        </p>
                    </div>
                    <div className={styles.shapeGrid}>
                        <article>
                            <div className={styles.shapeLine} />
                            <b>Text line</b>
                            <p>Use varied widths to make a believable text block.</p>
                            <code>placeholder col-8</code>
                        </article>
                        <article>
                            <div className={styles.shapeAvatar} />
                            <b>Avatar</b>
                            <p>
                                Use a rounded utility or your own sizing to suggest a profile image.
                            </p>
                            <code>placeholder rounded-circle</code>
                        </article>
                        <article>
                            <div className={styles.shapeButton} />
                            <b>Button</b>
                            <p>Make an action placeholder the size of the eventual control.</p>
                            <code>btn placeholder</code>
                        </article>
                        <article>
                            <div className={styles.shapeImage} />
                            <b>Media area</b>
                            <p>Reserve the image dimensions to avoid shifting nearby content.</p>
                            <code>placeholder w-100</code>
                        </article>
                    </div>
                    <CodeBlock label="Width helpers and placeholder sizes">
                        {variantsCode}
                    </CodeBlock>
                    <div className={styles.sizeDemo}>
                        <p className={styles.eyebrow}>HEIGHT SCALE</p>
                        <span className={styles.sizeXs}>EXTRA SMALL</span>
                        <span className={styles.sizeSm}>SMALL</span>
                        <span className={styles.sizeDefault}>DEFAULT</span>
                        <span className={styles.sizeLg}>LARGE</span>
                    </div>
                </section>

                <section className={styles.motionSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / ANIMATION AND MOTION</p>
                            <h2>Choose a quiet hint, or no motion.</h2>
                        </div>
                        <p>
                            Glow changes opacity. Wave moves a highlight across the placeholder.
                            Animation can draw attention to pending content, but it is optional and
                            should stay subtle.
                        </p>
                    </div>
                    <div className={styles.motionGrid}>
                        <article>
                            <span className={styles.motionIcon}>
                                <FiActivity aria-hidden="true" />
                            </span>
                            <b>Glow</b>
                            <p>
                                A gentle opacity pulse works well on short text lines and small
                                shapes.
                            </p>
                            <code>placeholder-glow</code>
                            <div className={`${styles.motionSample} ${styles.motionGlow}`}>
                                <i />
                                <i />
                            </div>
                        </article>
                        <article>
                            <span className={styles.motionIcon}>
                                <FiZap aria-hidden="true" />
                            </span>
                            <b>Wave</b>
                            <p>
                                A moving highlight creates a sweep. Keep the contrast low so it does
                                not compete with content.
                            </p>
                            <code>placeholder-wave</code>
                            <div className={`${styles.motionSample} ${styles.motionWave}`}>
                                <i />
                                <i />
                            </div>
                        </article>
                        <article>
                            <span className={styles.motionIcon}>
                                <FiShield aria-hidden="true" />
                            </span>
                            <b>Static</b>
                            <p>
                                A still skeleton is often enough. It is useful for reduced motion
                                preferences and slower devices.
                            </p>
                            <code>No animation class</code>
                            <div className={styles.motionSample}>
                                <i />
                                <i />
                            </div>
                        </article>
                    </div>
                    <div className={styles.warningStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Respect the user's reduced-motion preference. If you add custom
                            animation, disable or simplify it with prefers-reduced-motion. Avoid
                            fast flashing and do not use motion as the only indication that
                            something is loading.
                        </p>
                    </div>
                </section>

                <section className={styles.replacementSection} id="content-loading">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / LOADING LIFECYCLE</p>
                            <h2>Replace the skeleton when the request settles.</h2>
                        </div>
                        <p>
                            Placeholders represent a state controlled by your application. The
                            loading flag should turn off for success, empty data, or an error, with
                            the appropriate final content displayed for each outcome.
                        </p>
                    </div>
                    <div className={styles.lifecycle}>
                        <article>
                            <span>01</span>
                            <b>Start request</b>
                            <p>Set loading to true before fetching.</p>
                        </article>
                        <FiArrowRight aria-hidden="true" />
                        <article>
                            <span>02</span>
                            <b>Keep space</b>
                            <p>Show skeletons that fit the result layout.</p>
                        </article>
                        <FiArrowRight aria-hidden="true" />
                        <article>
                            <span>03</span>
                            <b>Render outcome</b>
                            <p>Show content, an empty state, or an error.</p>
                        </article>
                    </div>
                    <CodeBlock label="Conditional React loading and content states">
                        {replacementCode}
                    </CodeBlock>
                    <div className={styles.stateNotice}>
                        <div>
                            <FiCheck aria-hidden="true" />
                            <span>
                                <b>Success</b>
                                <small>Replace skeletons with real data.</small>
                            </span>
                        </div>
                        <div>
                            <FiInfo aria-hidden="true" />
                            <span>
                                <b>Empty</b>
                                <small>Explain that there is nothing to show.</small>
                            </span>
                        </div>
                        <div>
                            <FiShield aria-hidden="true" />
                            <span>
                                <b>Error</b>
                                <small>Offer a useful retry or next step.</small>
                            </span>
                        </div>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / ACCESSIBILITY</p>
                            <h2>Announce the state, not every gray shape.</h2>
                        </div>
                        <p>
                            People using assistive technology need to know that content is loading
                            and when the region changes. Decorative skeleton lines should not become
                            a confusing list of meaningless elements.
                        </p>
                    </div>
                    <div className={styles.accessGrid}>
                        <div className={styles.accessChecklist}>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Hide decorative shapes</b>
                                    <small>
                                        Use aria-hidden=&quot;true&quot; on the skeleton group.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Set the busy state</b>
                                    <small>
                                        Mark the region aria-busy=&quot;true&quot; while it updates.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Announce once</b>
                                    <small>
                                        Use a concise status such as Loading featured article.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Respect motion choices</b>
                                    <small>Support reduced motion for custom animations.</small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Show failures clearly</b>
                                    <small>
                                        Do not leave an endless skeleton after a request fails.
                                    </small>
                                </span>
                            </div>
                        </div>
                        <div className={styles.accessNote}>
                            <FiShield aria-hidden="true" />
                            <b>Use aria-busy on the changing region.</b>
                            <p>
                                Keep a live status outside or inside the busy region based on your
                                framework and assistive technology testing. Avoid frequently
                                replacing the status text because repeated announcements can become
                                noisy.
                            </p>
                        </div>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check your loading-state choices.</h2>
                        </div>
                        <p>Think through each question, then open it to read a suggested answer.</p>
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
                            <FiLayers aria-hidden="true" />
                        </span>
                        <p className={styles.eyebrow}>BUILD IT / MINI CHALLENGE</p>
                        <h2>Design a loading state for a profile card.</h2>
                        <p>
                            Show a round avatar, name, role, three lines of biography, and two
                            action buttons while profile data loads. Include a useful screen reader
                            status and explain how errors are handled.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE ANSWER</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                        <ol>
                            <li>
                                Keep the card container and its dimensions stable so the rest of the
                                page does not jump.
                            </li>
                            <li>
                                Place an avatar-shaped placeholder and text-line placeholders inside
                                the card, hiding the skeleton group with
                                aria-hidden=&quot;true&quot;.
                            </li>
                            <li>
                                Mark the profile region aria-busy=&quot;true&quot; while the request
                                is pending.
                            </li>
                            <li>Provide one status message such as Loading profile details.</li>
                            <li>
                                When loading finishes, render the name, role, biography, and real
                                actions; set the busy state to false.
                            </li>
                            <li>
                                If the request fails, replace the skeleton with a short error
                                message and a Retry button. If there is no profile, show a clear
                                empty state.
                            </li>
                        </ol>
                        <p>
                            Start with no animation, then add a subtle glow or wave only if it
                            improves the experience and honors reduced motion.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Preview the layout, then finish the state.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" /> Use placeholders to preview the shape of
                            content while data loads.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Combine placeholder with width and size
                            helpers to build varied shapes.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Glow and wave are optional animation
                            styles; a static placeholder is valid.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Hide decorative skeletons, announce
                            loading once, and mark the changing region busy.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Replace skeletons with content, empty
                            states, or errors when loading ends.
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Component topic navigation">
                    <NavLink to="/components/pagination">
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>
                                <FiArrowLeft aria-hidden="true" /> Pagination
                            </b>
                        </span>
                    </NavLink>
                    <NavLink to="/components/popovers">
                        <span>
                            <small>UP NEXT</small>
                            <b>
                                Popovers <FiArrowRight aria-hidden="true" />
                            </b>
                        </span>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default PlaceholdersPage;
