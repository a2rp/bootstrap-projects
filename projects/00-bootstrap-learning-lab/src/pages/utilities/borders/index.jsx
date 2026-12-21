import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCircle,
    FiCode,
    FiInfo,
    FiLayers,
    FiShield,
    FiSliders,
    FiSquare,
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

const borderColors = [
    { name: "Primary", key: "primary", rgb: "13 110 253" },
    { name: "Success", key: "success", rgb: "25 135 84" },
    { name: "Danger", key: "danger", rgb: "220 53 69" },
    { name: "Warning", key: "warning", rgb: "255 193 7" },
    { name: "Info", key: "info", rgb: "13 202 240" },
    { name: "Dark", key: "dark", rgb: "33 37 41" },
];

const sidesCode = [
    '<div class="border">All four sides</div>',
    '<div class="border-top">Top side only</div>',
    '<div class="border-end">End side only</div>',
    '<div class="border-bottom">Bottom side only</div>',
    '<div class="border-start">Start side only</div>',
    "",
    '<div class="border border-top-0">Remove the top border</div>',
].join("\n");

const colorOpacityCode = [
    '<div class="border border-success p-3">',
    "  Default success border",
    "</div>",
    "",
    '<div class="border border-success border-opacity-50 p-3">',
    "  Same border color at 50% opacity",
    "</div>",
    "",
    '<div class="border border-primary-subtle rounded-3 p-3">',
    "  A subtle border that adapts to color modes",
    "</div>",
].join("\n");

const sizeRadiusCode = [
    '<div class="border border-1 rounded-0">Thin, square edge</div>',
    '<div class="border border-3 rounded-3">Thicker, rounded edge</div>',
    '<img class="border border-2 rounded-circle" src="avatar.jpg" alt="...">',
    '<button class="border rounded-pill">Pill-shaped button</button>',
].join("\n");

const composedCode = [
    '<div class="p-3 bg-info bg-opacity-10 border border-info',
    '     border-start-0 rounded-end">',
    "  A tinted panel with one open side and rounded corners.",
    "</div>",
].join("\n");

const exercises = [
    {
        question: "How do you add a border to all four sides?",
        answer: "Add the border class. To remove a side, combine it with a directional reset such as border-top-0, border-end-0, border-bottom-0, or border-start-0.",
    },
    {
        question: "What do start and end mean in border-start and border-end?",
        answer: "They are logical directions that follow the text direction. Start and end adapt between left-to-right and right-to-left layouts, unlike hard-coded left and right sides.",
    },
    {
        question: "Does border-success set the border width?",
        answer: "It sets the border color. Add border or another border-side utility to establish the border, and use border-1 through border-5 to choose a width.",
    },
    {
        question: "How is border-opacity-50 different from opacity-50?",
        answer: "border-opacity-50 adjusts the alpha of a colored border. opacity-50 fades the whole element and all of its descendants.",
    },
    {
        question: "Which radius utilities create a circular avatar and a pill button?",
        answer: "Use rounded-circle for a circular shape, typically on a square image, and rounded-pill for a fully pill-shaped control.",
    },
    {
        question: "Which border colors are designed to respond to color modes?",
        answer: "The border-*-subtle utilities use color-mode-aware variables. The standard theme border-* color utilities do not all adapt to color modes in Bootstrap 5.3, so verify the current version and theme.",
    },
    {
        question: "When should a border be more than decoration?",
        answer: "If it communicates a control boundary, state, or grouping, ensure the visual boundary is perceivable and do not rely on color alone. Keep labels and interaction cues clear, and verify contrast against the surface.",
    },
];

const BordersPage = () => {
    const [side, setSide] = useState("all");
    const [colorKey, setColorKey] = useState("primary");
    const [width, setWidth] = useState(3);
    const [opacity, setOpacity] = useState(100);
    const [radius, setRadius] = useState("3");
    const selectedColor = borderColors.find((item) => item.key === colorKey) ?? borderColors[0];
    const sideClass = side === "all" ? "border" : `border-${side}`;
    const radiusClass =
        radius === "circle" || radius === "pill"
            ? `rounded-${radius}`
            : radius === "default"
              ? "rounded"
              : `rounded-${radius}`;

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/utilities">Utilities</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Borders</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiSquare aria-hidden="true" /> UTILITIES / BORDERS
                        </p>
                        <h1>Shape a boundary with a few utility classes.</h1>
                        <p className={styles.heroText}>
                            Bootstrap border utilities add or remove sides, set a theme color, tune
                            opacity and width, and round corners. Combine them to make the boundary
                            fit the content instead of adding custom CSS for every small variation.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#borders-playground">
                                Try the border builder <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/utilities/borders/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official Bootstrap guide <FiArrowRight aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div className={styles.heroVisual}>
                        <div className={styles.visualTop}>
                            <span>
                                <i /> SIDES / COLOR / CORNERS
                            </span>
                            <FiLayers aria-hidden="true" />
                        </div>
                        <div className={styles.heroShapes}>
                            <div className={styles.heroBox}>
                                <small>FULL BORDER</small>
                                <b>All around</b>
                            </div>
                            <div className={styles.heroUnderline}>
                                <small>BOTTOM BORDER</small>
                                <b>One side</b>
                            </div>
                            <div className={styles.heroPill}>Rounded pill</div>
                        </div>
                        <div className={styles.visualFoot}>
                            <span>STRUCTURE + DECORATION</span>
                            <b>Use just enough</b>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Choose where a border belongs and how it should feel.</h2>
                    </div>
                    <p className={styles.introText}>
                        Border utilities control the element's edge: which sides have a border, how
                        thick it is, what color it uses, how transparent it is, and how corners
                        curve. The classes compose, so a single element can use a colored border,
                        remove one side, and round only the remaining corner pair.
                    </p>
                </section>

                <section className={styles.playgroundSection} id="borders-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / INTERACTIVE BORDER BUILDER</p>
                            <h2>Change the sides, color, width, and radius.</h2>
                        </div>
                        <p>
                            Adjust the controls and compare the rendered panel with the class names
                            that describe it. Try a single-side border with a pill radius too.
                        </p>
                    </div>
                    <div className={styles.playground}>
                        <div className={styles.controls}>
                            <div className={styles.controlHeading}>
                                <FiSliders aria-hidden="true" />
                                <b>Border controls</b>
                                <span>LIVE</span>
                            </div>
                            <fieldset className={styles.sideControl}>
                                <legend>Which sides?</legend>
                                {[
                                    { label: "All sides", value: "all" },
                                    { label: "Top", value: "top" },
                                    { label: "End", value: "end" },
                                    { label: "Bottom", value: "bottom" },
                                    { label: "Start", value: "start" },
                                ].map((option) => (
                                    <label key={option.value}>
                                        <input
                                            type="radio"
                                            name="border-side"
                                            value={option.value}
                                            checked={side === option.value}
                                            onChange={() => setSide(option.value)}
                                        />
                                        <span>{option.label}</span>
                                    </label>
                                ))}
                            </fieldset>
                            <label className={styles.selectControl}>
                                <span>Border color</span>
                                <select
                                    value={colorKey}
                                    onChange={(event) => setColorKey(event.target.value)}
                                >
                                    {borderColors.map((item) => (
                                        <option value={item.key} key={item.key}>
                                            {item.name}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <label className={styles.rangeControl}>
                                <span>
                                    <b>Border width</b>
                                    <output>{width}px</output>
                                </span>
                                <input
                                    type="range"
                                    min="1"
                                    max="5"
                                    step="1"
                                    value={width}
                                    onChange={(event) => setWidth(Number(event.target.value))}
                                />
                                <small>Bootstrap provides border-1 through border-5.</small>
                            </label>
                            <label className={styles.rangeControl}>
                                <span>
                                    <b>Border opacity</b>
                                    <output>{opacity}%</output>
                                </span>
                                <input
                                    type="range"
                                    min="10"
                                    max="100"
                                    step="5"
                                    value={opacity}
                                    onChange={(event) => setOpacity(Number(event.target.value))}
                                />
                                <small>Opacity affects the border color, not the content.</small>
                            </label>
                            <label className={styles.selectControl}>
                                <span>Corner shape</span>
                                <select
                                    value={radius}
                                    onChange={(event) => setRadius(event.target.value)}
                                >
                                    <option value="0">Square</option>
                                    <option value="1">Small radius</option>
                                    <option value="3">Rounded</option>
                                    <option value="5">Large radius</option>
                                    <option value="circle">Circle</option>
                                    <option value="pill">Pill</option>
                                </select>
                            </label>
                        </div>
                        <div className={styles.previewColumn}>
                            <div className={styles.previewHeader}>
                                <span>LIVE PANEL</span>
                                <span>
                                    {sideClass} border-{colorKey} border-{width} {radiusClass}
                                </span>
                            </div>
                            <div className={styles.previewSurface}>
                                <div className={styles.previewMeta}>
                                    <span>CLASS COMBINATION</span>
                                    <FiSquare aria-hidden="true" />
                                </div>
                                <div
                                    className={`${styles.borderDemo} ${styles[`side${side[0].toUpperCase()}${side.slice(1)}`]} ${styles[`radius${radius[0].toUpperCase()}${radius.slice(1)}`]}`}
                                    style={{
                                        "--border-rgb": selectedColor.rgb,
                                        "--border-opacity": opacity / 100,
                                        "--border-width": `${width}px`,
                                    }}
                                >
                                    <b>Profile preferences</b>
                                    <p>Use an edge to show this content belongs together.</p>
                                    <span>
                                        {sideClass} / border-{colorKey} / border-{width}
                                    </span>
                                </div>
                                <div className={styles.previewFoot}>
                                    <span>CSS VARIABLES</span>
                                    <b>--bs-border-opacity: {opacity / 100}</b>
                                </div>
                            </div>
                            <div className={styles.previewCaption}>
                                <FiInfo aria-hidden="true" /> The border adds a visual boundary
                                without changing the panel's text or background.
                            </div>
                        </div>
                    </div>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            A border color utility does not create a border by itself. Pair a color
                            such as <code>border-primary</code> with <code>border</code> or a side
                            class, and use width utilities if you need a thicker line.
                        </p>
                    </div>
                </section>

                <section className={styles.sidesSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / ADD OR REMOVE SIDES</p>
                            <h2>Apply a border all around or on one edge.</h2>
                        </div>
                        <p>
                            Use border for every side or choose top, end, bottom, and start. The
                            start and end utilities follow text direction, which helps layouts adapt
                            to right-to-left languages.
                        </p>
                    </div>
                    <div className={styles.sidesGrid}>
                        <article>
                            <span>ALL SIDES</span>
                            <div className={styles.sidesDemo}>
                                <div className={styles.allSides}>border</div>
                            </div>
                            <small>A complete outline around a box.</small>
                        </article>
                        <article>
                            <span>ONE SIDE</span>
                            <div className={styles.sidesDemo}>
                                <div className={styles.oneSide}>border-bottom</div>
                            </div>
                            <small>Use a single edge as a section underline.</small>
                        </article>
                        <article>
                            <span>REMOVE A SIDE</span>
                            <div className={styles.sidesDemo}>
                                <div className={styles.removedSide}>border-top-0</div>
                            </div>
                            <small>Combine a border with a side reset.</small>
                        </article>
                    </div>
                    <CodeBlock label="Add or remove directional borders">{sidesCode}</CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Bootstrap uses logical start and end properties. A border-start stays at
                            the beginning of the writing direction, even when the page direction
                            changes.
                        </p>
                    </div>
                </section>

                <section className={styles.colorSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / COLOR AND OPACITY</p>
                            <h2>Use contextual color, then tune its strength.</h2>
                        </div>
                        <p>
                            Border color classes come from Bootstrap's theme colors. Opacity
                            utilities change the border's alpha using a CSS variable, while subtle
                            border colors can adapt to color modes.
                        </p>
                    </div>
                    <div className={styles.colorGrid}>
                        {borderColors.map((item) => (
                            <div
                                className={styles.colorSwatch}
                                key={item.key}
                                style={{ "--swatch-rgb": item.rgb }}
                            >
                                <span>{item.name}</span>
                                <i aria-hidden="true" />
                                <code>.border-{item.key}</code>
                            </div>
                        ))}
                    </div>
                    <CodeBlock label="Combine color, opacity, and subtle border utilities">
                        {colorOpacityCode}
                    </CodeBlock>
                    <div className={styles.opacityCompare}>
                        <div>
                            <span>100% BORDER ALPHA</span>
                            <i className={styles.opaqueLine} />
                            <small>Default color strength</small>
                        </div>
                        <div>
                            <span>25% BORDER ALPHA</span>
                            <i className={styles.translucentLine} />
                            <small>Thin and low opacity can disappear</small>
                        </div>
                    </div>
                    <div className={styles.warningStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Standard border theme colors do not all change with Bootstrap color
                            modes in version 5.3. The border-*-subtle family is intended to adapt.
                            Test your surfaces in each mode and keep important state cues clear.
                        </p>
                    </div>
                </section>

                <section className={styles.widthRadiusSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / WIDTH AND RADIUS</p>
                            <h2>Choose a line weight and corner treatment.</h2>
                        </div>
                        <p>
                            Border widths range from 1 to 5 in the default scale. Radius utilities
                            range from square corners through progressively rounded corners,
                            circles, and pills.
                        </p>
                    </div>
                    <div className={styles.widthRadiusGrid}>
                        <article className={styles.widthCard}>
                            <span>BORDER WIDTHS</span>
                            {[1, 2, 3, 4, 5].map((item) => (
                                <div className={styles.widthSample} key={item}>
                                    <b>border-{item}</b>
                                    <i style={{ "--sample-border-width": `${item}px` }} />
                                </div>
                            ))}
                        </article>
                        <article className={styles.radiusCard}>
                            <span>RADIUS SHAPES</span>
                            <div className={styles.radiusSamples}>
                                <div className={styles.radiusSmall}>rounded-1</div>
                                <div className={styles.radiusMedium}>rounded-3</div>
                                <div className={styles.radiusCircle}>
                                    <FiCircle aria-hidden="true" />
                                </div>
                                <div className={styles.radiusPill}>rounded-pill</div>
                            </div>
                        </article>
                    </div>
                    <CodeBlock label="Compose border width and radius utilities">
                        {sizeRadiusCode}
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            rounded-circle is useful for a square image or avatar. For a pill, make
                            sure the element's height and padding create the intended shape.
                        </p>
                    </div>
                </section>

                <section className={styles.compositionSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / COMPOSE A COMPONENT SURFACE</p>
                            <h2>Combine a tinted background with a selective border.</h2>
                        </div>
                        <p>
                            Border utilities become especially useful when paired with background,
                            spacing, and radius utilities. Each class has one job, and the
                            combination expresses the complete surface.
                        </p>
                    </div>
                    <div className={styles.compositionDemo}>
                        <div className={styles.compositionPanel}>
                            <span>NEW UPDATE</span>
                            <b>Your workspace is ready</b>
                            <p>Invite a teammate or continue setting up your account.</p>
                            <button type="button">View setup</button>
                        </div>
                        <div className={styles.compositionNotes}>
                            <h3>Class roles</h3>
                            <ul>
                                <li>
                                    <code>bg-info bg-opacity-10</code>
                                    <span>Tints the surface.</span>
                                </li>
                                <li>
                                    <code>border border-info</code>
                                    <span>Sets a contextual outline.</span>
                                </li>
                                <li>
                                    <code>border-start-0</code>
                                    <span>Removes the logical start edge.</span>
                                </li>
                                <li>
                                    <code>rounded-end</code>
                                    <span>Rounds the end corners.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <CodeBlock label="A soft information panel with an open start edge">
                        {composedCode}
                    </CodeBlock>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>
                                06 / ACCESSIBILITY AND RESPONSIVE DESIGN
                            </p>
                            <h2>Make the boundary support the content.</h2>
                        </div>
                        <p>
                            A border may help people recognize a control, group related content, or
                            notice a state. Keep the interface understandable when the border is
                            subtle, unavailable, or viewed in another color mode.
                        </p>
                    </div>
                    <div className={styles.accessGrid}>
                        <div className={styles.accessChecklist}>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Do not communicate status with color alone</b>
                                    <small>
                                        Add visible words or another clear cue for errors and
                                        success.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Keep control boundaries perceivable</b>
                                    <small>
                                        Check the border against the adjacent surface and in all
                                        themes.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Use start and end for directional layouts</b>
                                    <small>
                                        Logical side utilities adapt to right-to-left reading
                                        direction.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Use a radius that fits the component</b>
                                    <small>
                                        Keep hit areas and focus outlines clear around rounded
                                        controls.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Do not remove visible keyboard focus</b>
                                    <small>
                                        A focus indicator should remain obvious around interactive
                                        elements.
                                    </small>
                                </span>
                            </div>
                        </div>
                        <aside className={styles.accessNote}>
                            <FiShield aria-hidden="true" />
                            <b>A border should clarify, not carry all the meaning.</b>
                            <p>
                                Use semantic labels, text, and focus styles alongside visual
                                boundaries so people can understand and operate the interface.
                            </p>
                        </aside>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Choose the right border utilities.</h2>
                        </div>
                        <p>Try each question before expanding its answer.</p>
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
                            <FiSquare aria-hidden="true" />
                        </span>
                        <p className={styles.eyebrow}>BUILD IT / MINI CHALLENGE</p>
                        <h2>Style a profile settings panel.</h2>
                        <p>
                            Build a panel with a colored top edge, subtle body border, rounded
                            corners, and an avatar that is circular. Keep text and controls clear in
                            both light and dark modes.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE SOLUTION</span>
                            <FiCheck aria-hidden="true" />
                        </div>
                        <ol>
                            <li>
                                Use <code>border border-secondary-subtle</code> for the panel
                                outline and add <code>rounded-3</code>.
                            </li>
                            <li>
                                Add <code>border-top border-primary</code> to emphasize the top
                                edge, or choose another theme color that fits the interface.
                            </li>
                            <li>
                                Use <code>rounded-circle</code> on a square avatar image and provide
                                suitable alt text.
                            </li>
                            <li>
                                Keep the avatar and panel dimensions responsive so content does not
                                overflow on narrow screens.
                            </li>
                            <li>
                                Check text contrast, border visibility, and keyboard focus in both
                                color modes.
                            </li>
                            <li>
                                Use labels and headings to communicate the panel's purpose instead
                                of relying only on its border color.
                            </li>
                        </ol>
                        <p>
                            A component's class list can combine side, color, width, opacity, and
                            radius utilities.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Compose the edge that your content needs.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" /> Use border and side utilities to add or
                            remove edges.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Pair border color with a border width or
                            side utility.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Tune color alpha with border-opacity
                            utilities.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Use border-1 to border-5 and rounded
                            shape utilities.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Prefer subtle colors for color-mode-aware
                            borders and keep meaning explicit.
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Utility topic navigation">
                    <NavLink to="/utilities/background">
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>
                                <FiArrowLeft aria-hidden="true" /> Background
                            </b>
                        </span>
                    </NavLink>
                    <NavLink to="/utilities/colors">
                        <span>
                            <small>UP NEXT</small>
                            <b>
                                Colors <FiArrowRight aria-hidden="true" />
                            </b>
                        </span>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default BordersPage;
