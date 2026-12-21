import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiCrop,
    FiExternalLink,
    FiImage,
    FiInfo,
    FiLayers,
    FiMaximize,
    FiMonitor,
    FiPlay,
    FiSmartphone,
    FiShield,
    FiSliders,
    FiTablet,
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

const ratios = [
    { name: "Square", className: "ratio-1x1", value: "100%", description: "1:1", icon: FiCrop },
    {
        name: "Classic video",
        className: "ratio-4x3",
        value: "75%",
        description: "4:3",
        icon: FiTablet,
    },
    {
        name: "Widescreen",
        className: "ratio-16x9",
        value: "56.25%",
        description: "16:9",
        icon: FiMonitor,
    },
    {
        name: "Cinema",
        className: "ratio-21x9",
        value: "42.86%",
        description: "21:9",
        icon: FiMaximize,
    },
];

const videoCode = [
    '<div class="ratio ratio-16x9">',
    "  <iframe",
    '    src="https://www.youtube.com/embed/VIDEO_ID"',
    '    title="A clear title for this video"',
    "    allowfullscreen>",
    "  </iframe>",
    "</div>",
].join("\n");

const imageCode = [
    '<div class="ratio ratio-4x3">',
    "  <img",
    '    src="/images/workspace.jpg"',
    '    alt="A bright workspace with a laptop and notebook"',
    '    class="object-fit-cover">',
    "</div>",
].join("\n");

const customCode = [
    '<div class="ratio" style="--bs-aspect-ratio: 50%;">',
    '  <div class="custom-content">2:1 custom ratio</div>',
    "</div>",
    "",
    "/* ratio percentage = height / width × 100 */",
].join("\n");

const exercises = [
    {
        question: "What does an aspect ratio describe?",
        answer: "It describes the proportional relationship between a width and a height. A 16:9 frame is 16 units wide for every 9 units high, no matter how large the actual frame becomes.",
    },
    {
        question: "Which Bootstrap class makes a 16:9 responsive frame?",
        answer: 'Wrap the content in an element with both ratio and ratio-16x9: <div class="ratio ratio-16x9">. Put the iframe, video, image, or other content inside it.',
    },
    {
        question: "Why put an iframe inside a ratio wrapper?",
        answer: "The wrapper reserves the right proportional space as its width changes. Its immediate child is positioned and sized to fill that frame, so the embed scales with its parent.",
    },
    {
        question: "What percentage makes a 2:1 ratio with Bootstrap's custom property?",
        answer: "Use 50%. The helper's padding percentage represents height relative to width, so 1 divided by 2 multiplied by 100 is 50%.",
    },
    {
        question: "Can the ratio helper be used with an image?",
        answer: "Yes. The helper can size images as well as iframe, video, embed, object, and regular HTML content. Use object-fit-cover when a photo should fill the frame without distortion.",
    },
    {
        question: "What happens if you choose the wrong ratio for a video?",
        answer: "The frame can crop the video, leave blank bars, or distort content if sizing is forced incorrectly. Match the ratio to the original media or allow an appropriate contain behavior.",
    },
    {
        question: "How do you calculate a custom ratio percentage?",
        answer: "Divide the height by the width, then multiply by 100. For 3:2, calculate 2 divided by 3 times 100, which is about 66.67%.",
    },
    {
        question: "Should every image be forced into the same ratio?",
        answer: "No. Pick a ratio that suits the content and layout. Keep important subjects visible, provide useful alternative text, and avoid cropping that removes necessary information.",
    },
];

const RatioPage = () => {
    const [selectedRatio, setSelectedRatio] = useState("ratio-16x9");
    const [customHeight, setCustomHeight] = useState(50);
    const [mediaType, setMediaType] = useState("video");
    const isCustom = selectedRatio === "custom";
    const activeRatio = ratios.find((ratio) => ratio.className === selectedRatio);
    const ratioPadding = isCustom ? `${customHeight}%` : activeRatio.value;
    const ratioStyle = { "--demo-ratio": ratioPadding };
    const mediaLabel =
        mediaType === "video"
            ? "VIDEO FRAME"
            : mediaType === "image"
              ? "IMAGE FRAME"
              : "EMBED FRAME";

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/helpers">Helpers</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Ratio</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> HELPERS / RATIO
                        </p>
                        <h1>Keep media in shape as the screen changes.</h1>
                        <p className={styles.heroText}>
                            Bootstrap's ratio helper creates a responsive frame for video, images,
                            maps, and other embeds. Choose a built-in shape or set a custom ratio
                            while the content fills the available width.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#ratio-playground">
                                Try the ratio lab <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/helpers/ratio/"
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
                                <i /> RESPONSIVE FRAME
                            </span>
                            <FiMonitor aria-hidden="true" />
                        </div>
                        <div className={styles.heroFrame}>
                            <div>
                                <span>16:9</span>
                                <small>Width can change. Shape stays consistent.</small>
                            </div>
                            <FiPlay aria-hidden="true" />
                        </div>
                        <div className={styles.visualFoot}>
                            <span>FRAME / CONTENT</span>
                            <b>16 ÷ 9 = 1.78</b>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Let the frame resize without squeezing the media.</h2>
                    </div>
                    <p className={styles.introText}>
                        A responsive video should keep its shape while the available width changes.
                        Bootstrap's <code>ratio</code> helper reserves proportional height and fits
                        its immediate child inside the frame. The same pattern works for images,
                        maps, presentations, and other embedded content.
                    </p>
                </section>

                <section className={styles.ratioSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / BUILT-IN RATIOS</p>
                            <h2>Pick a shape that suits the content.</h2>
                        </div>
                        <p>
                            Bootstrap provides square, classic, widescreen, and cinematic ratios.
                            Select one to compare how the frame changes while the preview stays
                            responsive.
                        </p>
                    </div>
                    <div className={styles.ratioGrid}>
                        {ratios.map(({ name, className, description, icon: Icon }) => (
                            <button
                                className={
                                    selectedRatio === className
                                        ? styles.ratioChoiceActive
                                        : styles.ratioChoice
                                }
                                key={className}
                                type="button"
                                onClick={() => setSelectedRatio(className)}
                                aria-pressed={selectedRatio === className}
                            >
                                <span className={styles.ratioChoiceIcon}>
                                    <Icon aria-hidden="true" />
                                </span>
                                <b>{name}</b>
                                <small>{description}</small>
                                <span
                                    className={styles.miniFrame}
                                    style={{
                                        "--mini-ratio": ratios.find(
                                            (ratio) => ratio.className === className,
                                        ).value,
                                    }}
                                >
                                    <i />
                                </span>
                            </button>
                        ))}
                    </div>
                    <div className={styles.ratioPlayground} id="ratio-playground">
                        <div className={styles.playgroundControls}>
                            <div className={styles.controlHeading}>
                                <FiSliders aria-hidden="true" />
                                <b>Preview settings</b>
                                <span>LIVE</span>
                            </div>
                            <fieldset className={styles.settingGroup}>
                                <legend>Content type</legend>
                                <div>
                                    <label
                                        className={
                                            mediaType === "video"
                                                ? styles.choiceActive
                                                : styles.choice
                                        }
                                    >
                                        <input
                                            type="radio"
                                            name="media-type"
                                            value="video"
                                            checked={mediaType === "video"}
                                            onChange={() => setMediaType("video")}
                                        />
                                        Video
                                    </label>
                                    <label
                                        className={
                                            mediaType === "image"
                                                ? styles.choiceActive
                                                : styles.choice
                                        }
                                    >
                                        <input
                                            type="radio"
                                            name="media-type"
                                            value="image"
                                            checked={mediaType === "image"}
                                            onChange={() => setMediaType("image")}
                                        />
                                        Image
                                    </label>
                                    <label
                                        className={
                                            mediaType === "embed"
                                                ? styles.choiceActive
                                                : styles.choice
                                        }
                                    >
                                        <input
                                            type="radio"
                                            name="media-type"
                                            value="embed"
                                            checked={mediaType === "embed"}
                                            onChange={() => setMediaType("embed")}
                                        />
                                        Embed
                                    </label>
                                </div>
                            </fieldset>
                            <fieldset className={styles.settingGroup}>
                                <legend>Frame ratio</legend>
                                <div className={styles.ratioSelect}>
                                    {ratios.map((ratio) => (
                                        <button
                                            className={
                                                selectedRatio === ratio.className
                                                    ? styles.ratioChipActive
                                                    : styles.ratioChip
                                            }
                                            key={ratio.className}
                                            type="button"
                                            onClick={() => setSelectedRatio(ratio.className)}
                                            aria-pressed={selectedRatio === ratio.className}
                                        >
                                            {ratio.description}
                                        </button>
                                    ))}
                                    <button
                                        className={
                                            isCustom ? styles.ratioChipActive : styles.ratioChip
                                        }
                                        type="button"
                                        onClick={() => setSelectedRatio("custom")}
                                        aria-pressed={isCustom}
                                    >
                                        Custom
                                    </button>
                                </div>
                            </fieldset>
                            {isCustom && (
                                <label className={styles.customControl} htmlFor="custom-ratio">
                                    <span>
                                        <b>Height as a percentage of width</b>
                                        <output>{customHeight}%</output>
                                    </span>
                                    <input
                                        id="custom-ratio"
                                        type="range"
                                        min="25"
                                        max="100"
                                        value={customHeight}
                                        onChange={(event) =>
                                            setCustomHeight(Number(event.target.value))
                                        }
                                    />
                                    <small>For a 2:1 shape, set this to 50%.</small>
                                </label>
                            )}
                            <p className={styles.deviceHint}>
                                <FiSmartphone aria-hidden="true" />
                                <FiTablet aria-hidden="true" />
                                <FiMonitor aria-hidden="true" /> The same frame adapts to each
                                available width.
                            </p>
                        </div>
                        <div className={styles.previewColumn}>
                            <div className={styles.previewMeta}>
                                <span>{mediaLabel}</span>
                                <span>
                                    {isCustom
                                        ? `CUSTOM / ${customHeight}%`
                                        : activeRatio.description}
                                </span>
                            </div>
                            <div
                                className={`${styles.ratioFrame} ${mediaType === "image" ? styles.frameImage : mediaType === "embed" ? styles.frameEmbed : styles.frameVideo}`}
                                style={ratioStyle}
                            >
                                {mediaType === "video" && (
                                    <div className={styles.videoContent}>
                                        <span className={styles.playButton}>
                                            <FiPlay aria-hidden="true" />
                                        </span>
                                        <small>VIDEO PREVIEW</small>
                                        <b>Responsive embeds keep their shape</b>
                                        <span className={styles.videoTimeline}>
                                            <i />
                                        </span>
                                    </div>
                                )}
                                {mediaType === "image" && (
                                    <div className={styles.imageContent}>
                                        <span>
                                            <FiImage aria-hidden="true" />
                                        </span>
                                        <b>Photo frame</b>
                                        <small>
                                            Use object-fit to control how an image fills the frame.
                                        </small>
                                    </div>
                                )}
                                {mediaType === "embed" && (
                                    <div className={styles.embedContent}>
                                        <span className={styles.embedIcon}>
                                            <FiLayers aria-hidden="true" />
                                        </span>
                                        <b>Embedded content</b>
                                        <small>Maps, slides, dashboards, and more</small>
                                    </div>
                                )}
                            </div>
                            <div className={styles.frameCaption}>
                                <span>Current shape</span>
                                <b>
                                    {isCustom
                                        ? `Custom / ${customHeight}%`
                                        : activeRatio.description}
                                </b>
                                <span>Content fills the frame</span>
                            </div>
                        </div>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Bootstrap's ratio helper sizes its immediate child. If an image needs to
                            crop to fill the frame, use an object-fit utility such as{" "}
                            <code>object-fit-cover</code>. If every part of the image must remain
                            visible, choose a contain fit and accept empty space.
                        </p>
                    </div>
                </section>

                <section className={styles.conceptSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / USE THE HELPER</p>
                            <h2>Wrap the content in a ratio and modifier class.</h2>
                        </div>
                        <p>
                            Add <code>ratio</code> plus a ratio modifier such as{" "}
                            <code>ratio-16x9</code>. Bootstrap sizes the immediate child to fill the
                            responsive frame.
                        </p>
                    </div>
                    <div className={styles.conceptGrid}>
                        <article className={styles.conceptCard}>
                            <span>01</span>
                            <FiLayers aria-hidden="true" />
                            <h3>Wrap the media</h3>
                            <p>
                                Put the iframe, video, image, or embed directly inside the ratio
                                container.
                            </p>
                        </article>
                        <article className={styles.conceptCard}>
                            <span>02</span>
                            <FiCrop aria-hidden="true" />
                            <h3>Choose the shape</h3>
                            <p>
                                Select a built-in modifier that matches the source media and
                                intended layout.
                            </p>
                        </article>
                        <article className={styles.conceptCard}>
                            <span>03</span>
                            <FiMaximize aria-hidden="true" />
                            <h3>Customize when needed</h3>
                            <p>
                                Set <code>--bs-aspect-ratio</code> when none of the default ratios
                                fit your content.
                            </p>
                        </article>
                    </div>
                    <CodeBlock label="Responsive video embed with a 16:9 frame">
                        {videoCode}
                    </CodeBlock>
                    <CodeBlock label="Image inside a 4:3 frame">{imageCode}</CodeBlock>
                    <CodeBlock label="Custom 2:1 frame using the Bootstrap CSS variable">
                        {customCode}
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            For a ratio written as width:height, Bootstrap's custom percentage is{" "}
                            <code>height ÷ width × 100</code>. A 2:1 frame is 50%; a 3:2 frame is
                            about 66.67%. The default classes are generated from a Sass map, and
                            custom Sass projects can change that map.
                        </p>
                    </div>
                </section>

                <section className={styles.mathSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / THE RATIO MATH</p>
                            <h2>Calculate the height from the width.</h2>
                        </div>
                        <p>
                            The helper needs a height percentage based on the frame's width. Once
                            you know the width-to-height pair, the calculation is repeatable.
                        </p>
                    </div>
                    <div className={styles.mathGrid}>
                        <article>
                            <span>EXAMPLE A</span>
                            <b>16 : 9</b>
                            <code>9 ÷ 16 × 100 = 56.25%</code>
                            <p>
                                A typical widescreen video uses a frame that is 56.25% as tall as it
                                is wide.
                            </p>
                        </article>
                        <article>
                            <span>EXAMPLE B</span>
                            <b>3 : 2</b>
                            <code>2 ÷ 3 × 100 ≈ 66.67%</code>
                            <p>
                                A 3:2 photograph needs a taller frame than a 16:9 video at the same
                                width.
                            </p>
                        </article>
                        <article>
                            <span>EXAMPLE C</span>
                            <b>2 : 1</b>
                            <code>1 ÷ 2 × 100 = 50%</code>
                            <p>A custom 2:1 composition sets the aspect variable to 50%.</p>
                        </article>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / CONTENT AND ACCESSIBILITY</p>
                            <h2>A good frame still needs accessible media.</h2>
                        </div>
                        <p>
                            The ratio helper controls geometry. It does not supply a title,
                            transcript, image description, or controls for your media.
                        </p>
                    </div>
                    <div className={styles.accessGrid}>
                        <div className={styles.accessChecklist}>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Give every iframe a useful title</b>
                                    <small>
                                        Explain what the embedded content is, such as “Product setup
                                        video.”
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Add alternative text to meaningful images</b>
                                    <small>
                                        Describe the information the image contributes to the page.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Keep video controls available</b>
                                    <small>
                                        Do not cover playback controls with labels or decorative
                                        overlays.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Provide captions or a transcript</b>
                                    <small>
                                        Give people another way to access spoken information.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Check cropping at small sizes</b>
                                    <small>
                                        Important details should not disappear when the frame
                                        narrows.
                                    </small>
                                </span>
                            </div>
                        </div>
                        <aside className={styles.accessNote}>
                            <FiShield aria-hidden="true" />
                            <b>Geometry does not replace content.</b>
                            <p>
                                A ratio wrapper makes media responsive. You still need meaningful
                                labels, accessible controls, image descriptions, and any relevant
                                captions.
                            </p>
                        </aside>
                    </div>
                    <div className={styles.frameComparison}>
                        <div>
                            <span>RESPONSIVE / PROPORTIONAL</span>
                            <i className={styles.goodFrame}>
                                <b>16:9</b>
                            </i>
                            <small>Width changes and the shape is preserved</small>
                        </div>
                        <div>
                            <span>FIXED HEIGHT / BREAKS EASILY</span>
                            <i className={styles.fixedFrame}>
                                <b>16:9</b>
                            </i>
                            <small>May overflow or feel too tall on narrow screens</small>
                        </div>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Check your responsive-ratio understanding.</h2>
                        </div>
                        <p>Try each question first, then open it to compare your answer.</p>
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
                            <FiCrop aria-hidden="true" />
                        </span>
                        <p className={styles.eyebrow}>BUILD IT / MINI CHALLENGE</p>
                        <h2>Create a responsive lesson video.</h2>
                        <p>
                            Build a video embed that stays 16:9 on desktop and mobile. Then add a
                            3:2 image card and a custom 2:1 banner frame. Give each iframe a title,
                            each meaningful image useful alt text, and check the crop on a narrow
                            viewport.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE SOLUTION</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                        <ol>
                            <li>
                                Wrap the video iframe in an element with{" "}
                                <code>ratio ratio-16x9</code>.
                            </li>
                            <li>
                                Give the iframe a specific title, for example{" "}
                                <code>title="How to configure the project"</code>.
                            </li>
                            <li>
                                Wrap the image with <code>ratio ratio-4x3</code> and use{" "}
                                <code>object-fit-cover</code> if it should crop to fill.
                            </li>
                            <li>
                                For a 2:1 banner, use <code>class="ratio"</code> with{" "}
                                <code>--bs-aspect-ratio: 50%</code>.
                            </li>
                            <li>
                                Check the result at narrow and wide widths. Make sure the subject
                                stays visible and media controls remain usable.
                            </li>
                            <li>
                                Add captions or a transcript for video, and useful alt text for
                                informative images.
                            </li>
                        </ol>
                        <p>
                            If cropping removes important content, change the ratio or use a fit
                            that shows the whole image.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Choose the frame, then make the media fit.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" /> Wrap media with <code>ratio</code> and a
                            ratio modifier.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Built-in shapes include 1:1, 4:3, 16:9,
                            and 21:9.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Set <code>--bs-aspect-ratio</code> for a
                            custom shape.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Use object-fit to decide how images fill
                            the frame.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Add accessible labels, controls, alt
                            text, captions, and transcripts.
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Helper topic navigation">
                    <NavLink to="/helpers/icon-link">
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>
                                <FiArrowLeft aria-hidden="true" /> Icon link
                            </b>
                        </span>
                    </NavLink>
                    <NavLink to="/helpers/stacks">
                        <span>
                            <small>UP NEXT</small>
                            <b>
                                Stacks <FiArrowRight aria-hidden="true" />
                            </b>
                        </span>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default RatioPage;
