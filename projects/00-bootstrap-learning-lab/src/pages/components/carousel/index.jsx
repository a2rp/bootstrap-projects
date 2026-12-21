import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiEye,
    FiInfo,
    FiLayers,
    FiPauseCircle,
    FiPlayCircle,
    FiSmartphone,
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

const slides = [
    {
        number: "01",
        category: "FIELD NOTE / 01",
        title: "Give each slide one clear idea.",
        description:
            "A carousel works best when every item belongs to the same story and the next item adds useful context.",
        visual: "visualFirst",
        label: "A warm sunrise over a quiet landscape",
    },
    {
        number: "02",
        category: "FIELD NOTE / 02",
        title: "Keep controls easy to find.",
        description:
            "Previous, next, and direct slide controls help people explore at their own pace.",
        visual: "visualSecond",
        label: "Layered blue shapes representing a clear route",
    },
    {
        number: "03",
        category: "FIELD NOTE / 03",
        title: "Let readers stay in control.",
        description:
            "Manual movement avoids unexpected changes while someone is reading or using assistive technology.",
        visual: "visualThird",
        label: "A calm green horizon and simple path",
    },
];

const basicCode = [
    '<div id="storyCarousel" class="carousel slide">',
    '  <div class="carousel-inner">',
    '    <div class="carousel-item active">',
    '      <img src="/images/story-01.jpg" class="d-block w-100"',
    '        alt="A team sketching a plan around a table">',
    "    </div>",
    '    <div class="carousel-item">',
    '      <img src="/images/story-02.jpg" class="d-block w-100"',
    '        alt="A finished project plan on a desk">',
    "    </div>",
    "  </div>",
    "</div>",
].join("\n");

const controlsCode = [
    '<button class="carousel-control-prev" type="button"',
    '  data-bs-target="#storyCarousel" data-bs-slide="prev">',
    '  <span class="carousel-control-prev-icon" aria-hidden="true"></span>',
    '  <span class="visually-hidden">Previous</span>',
    "</button>",
    '<button class="carousel-control-next" type="button"',
    '  data-bs-target="#storyCarousel" data-bs-slide="next">',
    '  <span class="carousel-control-next-icon" aria-hidden="true"></span>',
    '  <span class="visually-hidden">Next</span>',
    "</button>",
].join("\n");

const indicatorCode = [
    '<div class="carousel-indicators">',
    '  <button type="button" data-bs-target="#storyCarousel"',
    '    data-bs-slide-to="0" class="active" aria-current="true"',
    '    aria-label="Show slide 1"></button>',
    '  <button type="button" data-bs-target="#storyCarousel"',
    '    data-bs-slide-to="1" aria-label="Show slide 2"></button>',
    "</div>",
].join("\n");

const captionCode = [
    '<div class="carousel-item active">',
    '  <img src="/images/field-guide.jpg" class="d-block w-100"',
    '    alt="A notebook beside a window overlooking a garden">',
    '  <div class="carousel-caption d-none d-md-block">',
    "    <h2>Make room for focused work</h2>",
    "    <p>Set up a simple place to plan, write, and review.</p>",
    "  </div>",
    "</div>",
].join("\n");

const fadeCode = [
    '<div id="quoteCarousel" class="carousel slide carousel-fade">',
    '  <div class="carousel-inner">',
    '    <div class="carousel-item active">',
    '      <div class="p-5 bg-body-tertiary">First short quote</div>',
    "    </div>",
    '    <div class="carousel-item">',
    '      <div class="p-5 bg-body-tertiary">Second short quote</div>',
    "    </div>",
    "  </div>",
    "</div>",
].join("\n");

const autoplayCode = [
    '<div id="featuredCarousel" class="carousel slide"',
    '  data-bs-ride="carousel">',
    '  <div class="carousel-inner">',
    '    <div class="carousel-item active" data-bs-interval="6000">',
    "      <!-- slide content -->",
    "    </div>",
    '    <div class="carousel-item" data-bs-interval="8000">',
    "      <!-- slide content -->",
    "    </div>",
    "  </div>",
    "  <!-- Add a visible pause or stop control for auto-rotation. -->",
    "</div>",
].join("\n");

const exercises = [
    {
        title: "Which slide should receive the active class?",
        answer: "Exactly one carousel-item should start with active so the initial slide is visible. If no item is active, the carousel has no visible starting slide.",
    },
    {
        title: "How do controls find the carousel they operate?",
        answer: "Give the carousel a unique id such as storyCarousel. Set each control's data-bs-target to #storyCarousel and give it the matching data-bs-slide value, prev or next.",
    },
    {
        title: "When should an image alt attribute be empty?",
        answer: 'Use meaningful alt text when the image contributes information. Use alt="" when the image is purely decorative and the same information is already available in nearby text.',
    },
    {
        title: "What should an auto-rotating carousel provide?",
        answer: "Provide a visible way to pause or stop rotation. Avoid starting motion unexpectedly when it is not necessary, and stop or pause when users interact so they can read and operate the controls.",
    },
    {
        title: "Do slides automatically get equal heights?",
        answer: "No. Bootstrap does not normalize slide dimensions. Choose consistent image dimensions or set a deliberate aspect ratio and object-fit behavior in your own styles.",
    },
];

const Carousel = () => {
    const [activeSlide, setActiveSlide] = useState(0);
    const [rotationEnabled, setRotationEnabled] = useState(false);
    const slide = slides[activeSlide];
    const moveTo = (index) => setActiveSlide((index + slides.length) % slides.length);

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/components">Components</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Carousel</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> COMPONENTS / 08
                        </p>
                        <h1>Show a sequence, one slide at a time.</h1>
                        <p className={styles.heroText}>
                            A carousel cycles through related images, text, or custom content.
                            Bootstrap supplies the layout and transition styles, while its
                            JavaScript component connects controls, indicators, touch input, and
                            optional timing.
                        </p>
                        <div className={styles.heroActions}>
                            <a href="#carousel-preview" className={styles.primaryAction}>
                                Try the carousel <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/components/carousel/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official documentation <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div className={styles.heroVisual} aria-hidden="true">
                        <div className={styles.heroOrbit}>
                            <span />
                            <span />
                            <span />
                        </div>
                        <div className={styles.heroCard}>
                            <small>SLIDE SEQUENCE</small>
                            <b>
                                One story.
                                <br />
                                Several frames.
                            </b>
                            <span className={styles.heroProgress}>
                                <i />
                            </span>
                            <div>
                                <span>01 / 03</span>
                                <span>MANUAL CONTROL</span>
                            </div>
                        </div>
                        <span className={styles.heroLabel}>CAROUSEL / CONTENT FLOW</span>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>A carousel is a small slideshow with shared controls.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            Each <code>.carousel-item</code> holds one slide. The{" "}
                            <code>.active</code> class identifies the slide that starts visible.
                            Previous and next buttons or indicators let Bootstrap's JavaScript move
                            the active state and run the transition.
                        </p>
                        <p>
                            Use a carousel only when the items form a meaningful sequence or a
                            compact set of related choices. Important information should not
                            disappear into a slide that visitors may never discover.
                        </p>
                    </div>
                    <div className={styles.anatomy}>
                        <span>
                            <b>carousel</b>
                            <small>unique component id</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>carousel-inner</b>
                            <small>holds all slides</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <b>carousel-item</b>
                            <small>one item is active</small>
                        </span>
                    </div>
                </section>

                <section className={styles.previewSection} id="carousel-preview">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>LIVE PREVIEW / MANUAL SLIDES</p>
                            <h2>Use the controls or choose a slide directly.</h2>
                        </div>
                        <p>
                            This small React preview demonstrates the interaction. The code examples
                            below show the corresponding Bootstrap component markup and data
                            attributes.
                        </p>
                    </div>
                    <div
                        className={styles.previewShell}
                        role="region"
                        aria-roledescription="carousel"
                        aria-label="Field notes carousel"
                    >
                        <div className={styles.previewTop}>
                            <span>
                                <FiEye aria-hidden="true" /> FIELD NOTES / A THREE-PART SERIES
                            </span>
                            <span>NO AUTO-ROTATION</span>
                        </div>
                        <div className={styles.previewBody}>
                            <div
                                className={`${styles.slideVisual} ${styles[slide.visual]}`}
                                role="img"
                                aria-label={slide.label}
                            >
                                <span className={styles.visualSun} />
                                <span className={styles.visualHorizonBack} />
                                <span className={styles.visualHorizonFront} />
                                <span className={styles.visualFrame}>
                                    {slide.number} / FIELD SERIES
                                </span>
                                <span className={styles.visualStamp}>
                                    NOTES
                                    <br />
                                    FOR
                                    <br />
                                    LATER
                                </span>
                            </div>
                            <div
                                className={styles.slideCopy}
                                role="group"
                                aria-roledescription="slide"
                                aria-label={`${activeSlide + 1} of ${slides.length}`}
                            >
                                <span className={styles.slideCategory}>{slide.category}</span>
                                <h3>{slide.title}</h3>
                                <p>{slide.description}</p>
                                <div className={styles.slideMeta}>
                                    <span>
                                        <FiCheck aria-hidden="true" /> RELATED CONTENT
                                    </span>
                                    <span>READING / 02 MIN</span>
                                </div>
                            </div>
                        </div>
                        <div className={styles.previewControls}>
                            <button
                                type="button"
                                className={styles.arrowButton}
                                onClick={() => moveTo(activeSlide - 1)}
                                aria-label="Previous slide"
                            >
                                <FiArrowLeft aria-hidden="true" />
                                <span>Previous</span>
                            </button>
                            <div
                                className={styles.indicators}
                                role="group"
                                aria-label="Choose a slide"
                            >
                                {slides.map((item, index) => (
                                    <button
                                        type="button"
                                        key={item.number}
                                        className={
                                            index === activeSlide ? styles.activeIndicator : ""
                                        }
                                        aria-label={`Show slide ${index + 1}: ${item.title}`}
                                        aria-current={index === activeSlide ? "true" : undefined}
                                        onClick={() => moveTo(index)}
                                    >
                                        <span>{item.number}</span>
                                    </button>
                                ))}
                            </div>
                            <button
                                type="button"
                                className={styles.arrowButton}
                                onClick={() => moveTo(activeSlide + 1)}
                                aria-label="Next slide"
                            >
                                <span>Next</span>
                                <FiArrowRight aria-hidden="true" />
                            </button>
                        </div>
                        <p
                            className={styles.slideAnnouncement}
                            aria-live="polite"
                            aria-atomic="true"
                        >
                            Slide {activeSlide + 1} of {slides.length}: {slide.title}
                        </p>
                    </div>
                    <div className={styles.previewNote}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            This preview is intentionally manual. Bootstrap supports automatic
                            cycling, but visitors should be able to stop motion and control when a
                            slide changes.
                        </p>
                    </div>
                </section>

                <section className={styles.structureSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / BASIC STRUCTURE</p>
                            <h2>Build the inner slides before adding controls.</h2>
                        </div>
                        <p>
                            Start with a unique id, a carousel-inner wrapper, and the slides. Put
                            active on the first slide so the component has a visible starting point.
                        </p>
                    </div>
                    <div className={styles.structureGrid}>
                        <div className={styles.structureSteps}>
                            <article>
                                <span>01</span>
                                <div>
                                    <b>Outer component</b>
                                    <p>The id connects indicators and controls to this carousel.</p>
                                </div>
                            </article>
                            <article>
                                <span>02</span>
                                <div>
                                    <b>Inner track</b>
                                    <p>carousel-inner groups the items into a single slideshow.</p>
                                </div>
                            </article>
                            <article>
                                <span>03</span>
                                <div>
                                    <b>Slide items</b>
                                    <p>Put active on exactly one item at initial render.</p>
                                </div>
                            </article>
                        </div>
                        <CodeBlock label="Two image slides">{basicCode}</CodeBlock>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Bootstrap does not automatically crop or equalize your images. Choose a
                            consistent ratio and use d-block w-100 so an image fills its slide
                            without inline whitespace.
                        </p>
                    </div>
                </section>

                <section className={styles.controlSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / PREVIOUS AND NEXT</p>
                            <h2>Make navigation explicit with real buttons.</h2>
                        </div>
                        <p>
                            Control buttons use data-bs-target to point to a carousel id.
                            data-bs-slide accepts prev or next. Keep the icon decorative and add a
                            text alternative for assistive technology.
                        </p>
                    </div>
                    <div className={styles.controlGrid}>
                        <div className={styles.controlDemo}>
                            <div>
                                <span>
                                    <FiArrowLeft aria-hidden="true" />
                                </span>
                                <small>MOVE BACK</small>
                            </div>
                            <div className={styles.controlDivider}>
                                <i />
                            </div>
                            <div>
                                <span>
                                    <FiArrowRight aria-hidden="true" />
                                </span>
                                <small>MOVE FORWARD</small>
                            </div>
                            <p>Buttons stay visible and operable by keyboard.</p>
                        </div>
                        <CodeBlock label="Previous and next controls">{controlsCode}</CodeBlock>
                    </div>
                    <p className={styles.helperText}>
                        The icon spans use aria-hidden because the visually-hidden labels provide
                        the accessible names. Match every data-bs-target to the exact id, including
                        its leading #.
                    </p>
                </section>

                <section className={styles.indicatorSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / DIRECT SELECTION</p>
                            <h2>Indicators reveal how many slides are available.</h2>
                        </div>
                        <p>
                            Each indicator button uses data-bs-slide-to with a zero-based index. Add
                            an accessible label and mark the current item so people can identify the
                            selected slide.
                        </p>
                    </div>
                    <div className={styles.indicatorGrid}>
                        <div className={styles.indicatorDemo}>
                            <span className={styles.indicatorDotActive}>01</span>
                            <span>02</span>
                            <span>03</span>
                            <i /> <b>3 slides in this sequence</b>
                        </div>
                        <CodeBlock label="Indicators for two slides">{indicatorCode}</CodeBlock>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Indicators are optional. They are especially useful when users need to
                            jump directly to one item or understand the length of a short sequence.
                        </p>
                    </div>
                </section>

                <section className={styles.captionSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / CAPTIONS AND TRANSITIONS</p>
                            <h2>Keep a caption readable over its image.</h2>
                        </div>
                        <p>
                            Place carousel-caption inside a carousel-item. Use a contrast layer or a
                            solid panel if the image changes too much behind the text. The example
                            hides captions on narrow screens, so make sure the same information is
                            available elsewhere.
                        </p>
                    </div>
                    <div className={styles.captionGrid}>
                        <div className={styles.captionDemo}>
                            <div className={styles.captionArtwork}>
                                <span />
                                <span />
                                <div>
                                    <small>FIELD GUIDE / 01</small>
                                    <b>Start with a simple plan</b>
                                    <p>Choose one useful first step.</p>
                                </div>
                            </div>
                            <span className={styles.captionFoot}>
                                Caption needs a readable contrast
                            </span>
                        </div>
                        <CodeBlock label="Caption inside a slide">{captionCode}</CodeBlock>
                    </div>
                    <div className={styles.transitionRow}>
                        <article>
                            <span className={styles.transitionSlide}>
                                <i />
                            </span>
                            <div>
                                <b>Slide transition</b>
                                <p>Default horizontal movement between slide items.</p>
                            </div>
                        </article>
                        <article>
                            <span className={`${styles.transitionSlide} ${styles.fadeSlide}`}>
                                <i />
                            </span>
                            <div>
                                <b>Crossfade transition</b>
                                <p>Add carousel-fade to switch from sliding to fading.</p>
                            </div>
                        </article>
                    </div>
                    <CodeBlock label="Use the fade variant">{fadeCode}</CodeBlock>
                </section>

                <section className={styles.autoplaySection}>
                    <div className={styles.autoplayIntro}>
                        <span className={styles.autoplayIcon}>
                            <FiPauseCircle aria-hidden="true" />
                        </span>
                        <div>
                            <p className={styles.eyebrow}>05 / AUTOMATIC CYCLING</p>
                            <h2>Autoplay needs user control.</h2>
                            <p>
                                Add data-bs-ride="carousel" to start cycling on page load. A
                                data-bs-interval on an item can change how long that particular
                                slide stays visible. Use autoplay only when it improves the
                                experience and provide a clear pause or stop button.
                            </p>
                        </div>
                    </div>
                    <div className={styles.autoplayGrid}>
                        <CodeBlock label="Configured intervals">{autoplayCode}</CodeBlock>
                        <div className={styles.autoplayChecklist}>
                            <h3>Before enabling autoplay</h3>
                            <span>
                                <FiCheck aria-hidden="true" /> Add a visible pause or stop button
                            </span>
                            <span>
                                <FiCheck aria-hidden="true" /> Pause while a person interacts
                            </span>
                            <span>
                                <FiCheck aria-hidden="true" /> Avoid hiding essential information
                            </span>
                            <span>
                                <FiCheck aria-hidden="true" /> Respect reduced-motion preferences
                            </span>
                            <button
                                type="button"
                                className={styles.rotationToggle}
                                aria-pressed={rotationEnabled}
                                onClick={() => setRotationEnabled((value) => !value)}
                            >
                                {rotationEnabled ? (
                                    <FiPauseCircle aria-hidden="true" />
                                ) : (
                                    <FiPlayCircle aria-hidden="true" />
                                )}
                                {rotationEnabled
                                    ? "Autoplay lesson: noted"
                                    : "Mark autoplay as understood"}
                            </button>
                        </div>
                    </div>
                    <p className={styles.autoplayDisclosure}>
                        The button above only records your learning checklist choice. It does not
                        start movement in this lesson preview.
                    </p>
                </section>

                <section className={styles.touchSection}>
                    <div className={styles.touchIcon}>
                        <FiSmartphone aria-hidden="true" />
                    </div>
                    <div>
                        <p className={styles.eyebrow}>06 / TOUCH AND RESPONSIVE MEDIA</p>
                        <h2>Design for both touch and keyboard use.</h2>
                        <p>
                            Bootstrap carousels support touch swipes by default. Set
                            data-bs-touch="false" when swiping should be disabled. Keep the visible
                            buttons available so touch gestures are never the only way to change
                            slides.
                        </p>
                    </div>
                    <div className={styles.touchStats}>
                        <span>
                            <b>Tap</b>
                            <small>controls work on touch</small>
                        </span>
                        <span>
                            <b>Swipe</b>
                            <small>enabled by default</small>
                        </span>
                        <span>
                            <b>Keyboard</b>
                            <small>buttons remain focusable</small>
                        </span>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.accessIcon}>
                        <FiCheck aria-hidden="true" />
                    </div>
                    <div className={styles.accessCopy}>
                        <p className={styles.eyebrow}>ACCESSIBILITY CHECK</p>
                        <h2>Make each slide change understandable and controllable.</h2>
                        <p>
                            Use buttons with accessible names, descriptive image alternatives,
                            visible focus, and a clear current-slide state. Avoid automatic rotation
                            when it is not needed. If movement starts automatically, include a pause
                            or stop control and make sure keyboard focus does not unexpectedly jump.
                        </p>
                    </div>
                    <div className={styles.accessList}>
                        <span>
                            <FiCheck aria-hidden="true" /> One active slide at first
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Labeled next and previous controls
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Pause control for automatic motion
                        </span>
                    </div>
                </section>

                <section className={styles.practiceSection}>
                    <div className={styles.practiceHeader}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check your carousel setup.</h2>
                            <p>
                                Answer each question first, then expand to compare your reasoning.
                            </p>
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
                            <p className={styles.eyebrow}>CHALLENGE / A THREE-STEP STORY</p>
                            <h2>Create a carousel for a short project story.</h2>
                            <p>
                                Build three slides that explain a project from idea to result. Add
                                meaningful images, captions, previous and next controls, and
                                indicators. Test the experience on a narrow screen and with a
                                keyboard.
                            </p>
                        </div>
                        <span className={styles.challengeNumber}>
                            03
                            <br />
                            SLIDES
                        </span>
                    </div>
                    <div className={styles.challengeGrid}>
                        <div className={styles.solutionCard}>
                            <span className={styles.solutionKicker}>SOLUTION CHECKLIST</span>
                            <h3>What a complete result includes</h3>
                            <ol>
                                <li>
                                    <span>01</span>One unique carousel id
                                </li>
                                <li>
                                    <span>02</span>Three items, first item active
                                </li>
                                <li>
                                    <span>03</span>Alt text matched to each image
                                </li>
                                <li>
                                    <span>04</span>Named buttons and current indicators
                                </li>
                                <li>
                                    <span>05</span>Pause control if slides rotate
                                </li>
                            </ol>
                        </div>
                        <CodeBlock label="Challenge solution: a third slide">
                            {[
                                '<div class="carousel-item">',
                                '  <img src="/images/project-result.jpg" class="d-block w-100"',
                                '    alt="The finished project displayed on a laptop">',
                                '  <div class="carousel-caption d-none d-md-block">',
                                "    <h2>Share the finished result</h2>",
                                "    <p>Close the story with what changed and what comes next.</p>",
                                "  </div>",
                                "</div>",
                                "<!-- Add the slide to carousel-inner and a matching indicator. -->",
                            ].join("\n")}
                        </CodeBlock>
                    </div>
                    <p className={styles.challengeNote}>
                        <FiCheck aria-hidden="true" /> Keep all important project details available
                        in the page even if a visitor does not advance the carousel.
                    </p>
                </section>

                <section className={styles.referenceSection}>
                    <div>
                        <p className={styles.eyebrow}>KEEP LEARNING</p>
                        <h2>Study the component and its accessibility pattern.</h2>
                        <p>
                            Bootstrap documents the component classes, options, methods, and events.
                            W3C WAI explains carousel structure, keyboard operation, slide
                            announcements, and motion controls.
                        </p>
                    </div>
                    <div className={styles.referenceLinks}>
                        <a
                            href="https://getbootstrap.com/docs/5.3/components/carousel/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Bootstrap carousel docs <FiExternalLink aria-hidden="true" />
                        </a>
                        <a
                            href="https://www.w3.org/WAI/tutorials/carousels/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            W3C WAI carousel tutorial <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </section>

                <nav className={styles.pageNavigation} aria-label="Components topic navigation">
                    <NavLink to="/components/cards" className={styles.previousLink}>
                        <span>PREVIOUS TOPIC</span>
                        <b>
                            <FiArrowRight aria-hidden="true" /> Cards
                        </b>
                    </NavLink>
                    <NavLink to="/components/close-button" className={styles.nextLink}>
                        <span>NEXT TOPIC</span>
                        <b>
                            Close button <FiArrowRight aria-hidden="true" />
                        </b>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default Carousel;
