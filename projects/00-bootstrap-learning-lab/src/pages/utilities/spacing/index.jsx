import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiGrid,
    FiInfo,
    FiMove,
    FiSliders,
    FiSmartphone,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const spacingValues = ["0", "1", "2", "3", "4", "5"];
const spacingScale = ["0", "0.25rem", "0.5rem", "1rem", "1.5rem", "3rem"];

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

const SpacingPage = () => {
    const [property, setProperty] = useState("p");
    const [side, setSide] = useState("");
    const [size, setSize] = useState("3");
    const [gapSize, setGapSize] = useState("3");
    const utilityClass = `${property}${side}-${size}`;
    const selectedSpace = spacingScale[Number(size)] ?? "0";
    const styleProperty = property === "p" ? "padding" : "margin";
    const affectedSides = {
        "": [""],
        t: ["Top"],
        b: ["Bottom"],
        s: ["InlineStart"],
        e: ["InlineEnd"],
        x: ["InlineStart", "InlineEnd"],
        y: ["Top", "Bottom"],
    }[side];
    const previewStyle = Object.fromEntries(
        affectedSides.map((affectedSide) => [`${styleProperty}${affectedSide}`, selectedSpace]),
    );

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/utilities">Utilities</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Spacing</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiMove aria-hidden="true" /> UTILITIES / SPACING
                        </p>
                        <h1>Make room for content to feel clear.</h1>
                        <p className={styles.heroText}>
                            Use margin to create room around an element, padding to create room
                            inside it, and gap to space a group of items. Learn Bootstrap's class
                            notation and build a spacing rhythm that adapts across screen sizes.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#spacing-playground">
                                Try the spacing controls <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/utilities/spacing/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official Bootstrap guide <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="Diagram showing spacing around a card"
                    >
                        <div className={styles.visualTop}>
                            <span>
                                <i /> OUTSIDE / INSIDE / BETWEEN
                            </span>
                            <FiGrid aria-hidden="true" />
                        </div>
                        <div className={styles.heroStage}>
                            <div className={styles.outerSpace}>
                                <span>MARGIN</span>
                                <div className={styles.innerSpace}>
                                    <span>PADDING</span>
                                    <div className={styles.heroCard}>
                                        <b>Readable content</b>
                                        <small>Space gives the text room to breathe.</small>
                                    </div>
                                </div>
                            </div>
                            <div className={styles.dimensionTag}>
                                m-3 <b>+</b> p-3
                            </div>
                        </div>
                        <div className={styles.visualFoot}>
                            <span>THREE DIFFERENT TOOLS</span>
                            <b>m / p / gap</b>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div>
                        <p className={styles.eyebrow}>THE MENTAL MODEL</p>
                        <h2>Ask where the empty space should live.</h2>
                    </div>
                    <p className={styles.introText}>
                        Margin is outside the border and separates an element from neighbors.
                        Padding is inside the border and separates content from the element's edge.
                        Gap belongs to a flex or grid parent and separates its children. Pick the
                        tool that matches the relationship you want to express.
                    </p>
                </section>

                <section className={styles.playgroundSection} id="spacing-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / INTERACTIVE PLAYGROUND</p>
                            <h2>Change the utility and see its spacing scale.</h2>
                        </div>
                        <p>
                            Try padding and margin values from 0 through 5. The value label below
                            shows the default Bootstrap spacing scale in rem units.
                        </p>
                    </div>
                    <div className={styles.playground}>
                        <div className={styles.controls}>
                            <div className={styles.controlHeading}>
                                <FiSliders aria-hidden="true" />
                                <b>Spacing controls</b>
                                <span>LIVE</span>
                            </div>
                            <label className={styles.selectControl}>
                                <span>Property</span>
                                <select
                                    value={property}
                                    onChange={(event) => setProperty(event.target.value)}
                                >
                                    <option value="p">Padding (inside)</option>
                                    <option value="m">Margin (outside)</option>
                                </select>
                            </label>
                            <label className={styles.selectControl}>
                                <span>Side shorthand</span>
                                <select
                                    value={side}
                                    onChange={(event) => setSide(event.target.value)}
                                >
                                    <option value="">All sides</option>
                                    <option value="t">Top</option>
                                    <option value="b">Bottom</option>
                                    <option value="s">Start</option>
                                    <option value="e">End</option>
                                    <option value="x">Horizontal</option>
                                    <option value="y">Vertical</option>
                                </select>
                            </label>
                            <label className={styles.selectControl}>
                                <span>Scale step</span>
                                <select
                                    value={size}
                                    onChange={(event) => setSize(event.target.value)}
                                >
                                    {spacingValues.map((value) => (
                                        <option value={value} key={value}>
                                            {value} - {spacingScale[Number(value)]}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <div className={styles.utilityReadout}>
                                <span>UTILITY CLASS</span>
                                <code>{utilityClass}</code>
                                <small>
                                    {property === "p" ? "Padding" : "Margin"}: {selectedSpace}
                                </small>
                            </div>
                            <p className={styles.controlHint}>
                                <FiInfo aria-hidden="true" /> The visible sample uses a CSS preview
                                of the selected default spacing token.
                            </p>
                        </div>
                        <div className={styles.previewColumn}>
                            <div className={styles.previewHeader}>
                                <span>OUTER CONTAINER</span>
                                <span>CLASS: {utilityClass}</span>
                            </div>
                            <div className={styles.previewSurface}>
                                <div
                                    className={`${styles.sampleBox} ${property === "m" ? styles.marginSample : ""}`}
                                    style={previewStyle}
                                >
                                    <span className={styles.sampleLabel}>
                                        {property === "p" ? "PADDING AREA" : "CONTENT BOX"}
                                    </span>
                                    <b>Card content</b>
                                    <small>
                                        {property === "p"
                                            ? "The background extends through the inner space."
                                            : "Margin creates room outside this box."}
                                    </small>
                                </div>
                                <div className={styles.previewLegend}>
                                    <span>
                                        <i className={styles.legendMargin}></i> Margin is outside
                                    </span>
                                    <span>
                                        <i className={styles.legendPadding}></i> Padding is inside
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className={styles.notationSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / READ THE CLASS</p>
                            <h2>Decode the shorthand one part at a time.</h2>
                        </div>
                        <p>
                            The name tells you which CSS property changes, which side is affected,
                            and which spacing token is used.
                        </p>
                    </div>
                    <div className={styles.notationLayout}>
                        <div className={styles.notationCard}>
                            <div className={styles.classFormula}>
                                <span>m</span>
                                <span>x</span>
                                <span>3</span>
                            </div>
                            <div className={styles.formulaLabels}>
                                <span>property</span>
                                <span>sides</span>
                                <span>scale</span>
                            </div>
                            <p>
                                <code>mx-3</code> sets horizontal margins to the size 3 spacing
                                token. Replace <code>m</code> with <code>p</code> for padding.
                            </p>
                        </div>
                        <div className={styles.notationTable}>
                            <div>
                                <b>PROPERTY</b>
                                <span>
                                    <code>m</code> margin
                                </span>
                                <span>
                                    <code>p</code> padding
                                </span>
                            </div>
                            <div>
                                <b>SIDES</b>
                                <span>
                                    <code>t</code> top · <code>b</code> bottom
                                </span>
                                <span>
                                    <code>s</code> start · <code>e</code> end
                                </span>
                                <span>
                                    <code>x</code> horizontal · <code>y</code> vertical
                                </span>
                                <span>blank means all four sides</span>
                            </div>
                            <div>
                                <b>SIZE</b>
                                <span>
                                    <code>0</code> removes space
                                </span>
                                <span>
                                    <code>1</code> through <code>5</code> use the scale
                                </span>
                                <span>
                                    <code>auto</code> is available for margin
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className={styles.exampleStrip}>
                        <span>
                            <code>p-3</code>
                            <small>padding all sides</small>
                        </span>
                        <span>
                            <code>mt-2</code>
                            <small>margin top</small>
                        </span>
                        <span>
                            <code>px-4</code>
                            <small>horizontal padding</small>
                        </span>
                        <span>
                            <code>my-5</code>
                            <small>vertical margin</small>
                        </span>
                    </div>
                </section>

                <section className={styles.scaleSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / DEFAULT SPACING SCALE</p>
                            <h2>Use a small set of values consistently.</h2>
                        </div>
                        <p>
                            By default, Bootstrap's spacer is 1rem. The numbered tokens are
                            fractions or multiples of that base. A project can customize the Sass
                            spacer map.
                        </p>
                    </div>
                    <div className={styles.scaleGrid}>
                        {spacingScale.map((value, index) => (
                            <article className={styles.scaleCard} key={value}>
                                <div className={styles.scaleVisual}>
                                    <span style={{ width: `calc(8px + ${index * 12}px)` }}></span>
                                </div>
                                <div>
                                    <small>SIZE {index}</small>
                                    <b>{value}</b>
                                    <code>{index === 0 ? `p-${index}` : `p-${index}`}</code>
                                </div>
                            </article>
                        ))}
                    </div>
                    <div className={styles.scaleNote}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            Spacing steps are tokens, not pixels. For example, <code>p-3</code> is
                            normally <code>1rem</code>, which follows the root font size.
                        </p>
                    </div>
                </section>

                <section className={styles.sidesSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / SIDES AND DIRECTION</p>
                            <h2>Prefer logical start and end for text direction.</h2>
                        </div>
                        <p>
                            Use physical top and bottom when the relationship is vertical. Use
                            logical start and end for inline direction, so the spacing adapts to
                            left-to-right and right-to-left layouts.
                        </p>
                    </div>
                    <div className={styles.sidesGrid}>
                        <article className={styles.sideCard}>
                            <div className={styles.sideDiagram}>
                                <span>top</span>
                                <div>
                                    <i></i>
                                    <i></i>
                                </div>
                                <span>bottom</span>
                            </div>
                            <h3>One side</h3>
                            <p>
                                <code>mt-3</code> adds top margin. <code>pb-2</code> adds bottom
                                padding. Useful for a single, clear adjustment.
                            </p>
                        </article>
                        <article className={styles.sideCard}>
                            <div className={`${styles.sideDiagram} ${styles.horizontalDiagram}`}>
                                <span>start</span>
                                <div>
                                    <i></i>
                                    <i></i>
                                </div>
                                <span>end</span>
                            </div>
                            <h3>Logical inline sides</h3>
                            <p>
                                <code>ms-3</code> means margin-start. It maps to left in LTR and
                                right in RTL. <code>me-3</code> means margin-end.
                            </p>
                        </article>
                        <article className={styles.sideCard}>
                            <div className={`${styles.sideDiagram} ${styles.axisDiagram}`}>
                                <span>top / bottom</span>
                                <div>
                                    <i></i>
                                    <i></i>
                                </div>
                                <span>left / right</span>
                            </div>
                            <h3>Both sides on an axis</h3>
                            <p>
                                <code>px-3</code> applies padding on both inline sides.{" "}
                                <code>my-4</code> applies margin above and below.
                            </p>
                        </article>
                    </div>
                    <CodeBlock label="LOGICAL SPACING EXAMPLE">
                        {'<button class="ms-2 me-3 px-4 py-2">\n  Continue\n</button>'}
                    </CodeBlock>
                </section>

                <section className={styles.marginSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / MARGIN AUTO</p>
                            <h2>Center a fixed-width block with auto margins.</h2>
                        </div>
                        <p>
                            Horizontal auto margins share the remaining space on both sides. The
                            block needs a width smaller than its parent for the centering to be
                            visible.
                        </p>
                    </div>
                    <div className={styles.centerDemo}>
                        <div className={styles.centerParent}>
                            <span>PARENT / FULL WIDTH</span>
                            <div className={styles.centeredItem}>
                                <b>mx-auto</b>
                                <small>fixed-width block</small>
                            </div>
                        </div>
                        <div className={styles.centerCopy}>
                            <h3>What makes it center?</h3>
                            <p>
                                The element has a width, and <code>mx-auto</code> applies{" "}
                                <code>margin-left: auto</code> and <code>margin-right: auto</code>.
                                The browser distributes available horizontal room evenly.
                            </p>
                            <CodeBlock label="CENTER A BLOCK">
                                {
                                    '<div class="mx-auto" style="width: 12rem;">\n  Centered content\n</div>'
                                }
                            </CodeBlock>
                            <p className={styles.caution}>
                                <FiInfo aria-hidden="true" /> <code>mx-auto</code> does not center
                                every kind of item. For flex children, use the parent's alignment
                                utilities when that better describes the layout.
                            </p>
                        </div>
                    </div>
                </section>

                <section className={styles.gapSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>06 / GAP FOR GROUPS</p>
                            <h2>Let a parent own the space between children.</h2>
                        </div>
                        <p>
                            When children are arranged with flexbox or CSS grid, a gap utility
                            creates consistent space between them without adding margins to each
                            child.
                        </p>
                    </div>
                    <div className={styles.gapLayout}>
                        <div className={styles.gapControls}>
                            <label className={styles.selectControl}>
                                <span>Gap size</span>
                                <select
                                    value={gapSize}
                                    onChange={(event) => setGapSize(event.target.value)}
                                >
                                    {spacingValues.map((value) => (
                                        <option value={value} key={value}>
                                            gap-{value} ({spacingScale[Number(value)]})
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <div className={styles.utilityReadout}>
                                <span>PARENT CLASS</span>
                                <code>gap-{gapSize}</code>
                            </div>
                            <p>
                                Try changing the gap. This control updates both the space and its
                                utility label.
                            </p>
                        </div>
                        <div className={styles.gapPreview}>
                            <div className={styles.gapHeader}>
                                <FiGrid aria-hidden="true" /> GRID CHILDREN{" "}
                                <code>gap-{gapSize}</code>
                            </div>
                            <div
                                className={styles.gapItems}
                                style={{ gap: spacingScale[Number(gapSize)] }}
                            >
                                <div>
                                    01 <b>First</b>
                                </div>
                                <div>
                                    02 <b>Second</b>
                                </div>
                                <div>
                                    03 <b>Third</b>
                                </div>
                                <div>
                                    04 <b>Fourth</b>
                                </div>
                            </div>
                            <small>
                                One parent gap controls the spacing between every grid item.
                            </small>
                        </div>
                    </div>
                    <div className={styles.gapFacts}>
                        <p>
                            <b>
                                <code>gap-*</code>
                            </b>
                            <span>space in both directions</span>
                        </p>
                        <p>
                            <b>
                                <code>row-gap-*</code>
                            </b>
                            <span>vertical space between rows</span>
                        </p>
                        <p>
                            <b>
                                <code>column-gap-*</code>
                            </b>
                            <span>horizontal space between columns</span>
                        </p>
                    </div>
                    <CodeBlock label="GRID GAP">
                        {
                            '<div class="d-grid gap-3">\n  <article>First item</article>\n  <article>Second item</article>\n</div>'
                        }
                    </CodeBlock>
                </section>

                <section className={styles.responsiveSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>07 / RESPONSIVE SPACING</p>
                            <h2>Change the spacing at a breakpoint.</h2>
                        </div>
                        <p>
                            Spacing utilities support responsive breakpoint infixes. The class
                            without an infix applies at every size; an infix such as <code>md</code>{" "}
                            applies from the medium breakpoint and up.
                        </p>
                    </div>
                    <div className={styles.responsiveLayout}>
                        <div className={styles.devicePreview}>
                            <div className={styles.phone}>
                                <span>
                                    <FiSmartphone aria-hidden="true" /> SMALL
                                </span>
                                <div className={styles.phoneCard}>
                                    <b>Compact</b>
                                    <i></i>
                                </div>
                            </div>
                            <div className={styles.desktop}>
                                <span>MEDIUM AND UP</span>
                                <div className={styles.desktopCard}>
                                    <b>More room</b>
                                    <i></i>
                                </div>
                            </div>
                        </div>
                        <div className={styles.responsiveCopy}>
                            <h3>Keep small screens compact, then add room.</h3>
                            <p>
                                The example starts with modest padding and increases it at the
                                medium breakpoint. It preserves comfortable touch targets and can
                                prevent a narrow card from feeling crowded.
                            </p>
                            <CodeBlock label="RESPONSIVE PADDING">
                                {
                                    '<article class="p-2 p-md-4 p-lg-5">\n  Content with responsive breathing room\n</article>'
                                }
                            </CodeBlock>
                            <p className={styles.note}>
                                <FiInfo aria-hidden="true" /> Bootstrap's responsive spacing class
                                format is <code>{"{property}{side}-{breakpoint}-{size}"}</code>, for
                                example <code>px-md-4</code>.
                            </p>
                        </div>
                    </div>
                </section>

                <section className={styles.compositionSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>08 / COMBINE WITH CARE</p>
                            <h2>Compose utilities without obscuring intent.</h2>
                        </div>
                        <p>
                            Several utilities can work together when each has a clear job. Keep
                            responsive variants readable and avoid competing utilities that set the
                            same property.
                        </p>
                    </div>
                    <div className={styles.compositionGrid}>
                        <article>
                            <span>GOOD / CLEAR RESPONSIBILITIES</span>
                            <CodeBlock label="CARD SPACING">
                                {
                                    '<section class="py-5">\n  <div class="container">\n    <div class="row g-4">\n      <article class="col-md-6 p-3">Card</article>\n    </div>\n  </div>\n</section>'
                                }
                            </CodeBlock>
                            <p>
                                Section padding creates vertical room, grid gutter spaces columns
                                and rows, and card padding separates the card content from its edge.
                            </p>
                        </article>
                        <article>
                            <span>CHECK / COMPETING RULES</span>
                            <CodeBlock label="AVOID DUPLICATES">
                                {'<div class="p-2 p-3">\n  Which padding should I expect?\n</div>'}
                            </CodeBlock>
                            <p>
                                Two classes set the same property at the same breakpoint. Avoid
                                depending on stylesheet order; keep one clear value or use
                                intentional breakpoint variants such as <code>p-2 p-md-3</code>.
                            </p>
                        </article>
                    </div>
                </section>

                <section className={styles.practiceSection}>
                    <div className={styles.practiceHeading}>
                        <div>
                            <p className={styles.eyebrow}>09 / PRACTICE</p>
                            <h2>Exercises with answers.</h2>
                        </div>
                        <p>Try to name the class before opening each answer.</p>
                    </div>
                    <div className={styles.exerciseList}>
                        <details>
                            <summary>
                                <span>01</span>
                                <b>
                                    Which utility adds 1rem of padding on all four sides by default?
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> <code>p-3</code>. The default spacer is
                                1rem, and size 3 equals one spacer.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>02</span>
                                <b>How do you apply bottom margin at size 4?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> <code>mb-4</code>. <code>m</code> is
                                margin, <code>b</code> is bottom, and <code>4</code> selects 1.5rem
                                by default.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>03</span>
                                <b>
                                    Which class applies horizontal padding at the medium breakpoint
                                    and above?
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> <code>px-md-4</code>. The <code>md</code>{" "}
                                infix comes before the scale value.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>04</span>
                                <b>
                                    What is the difference between <code>mx-3</code> and{" "}
                                    <code>gap-3</code>?
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> <code>mx-3</code> adds horizontal margin to
                                one element. <code>gap-3</code> sets spacing between children in a
                                flex or grid parent.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>05</span>
                                <b>Which start/end class adds logical start padding of size 2?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> <code>ps-2</code>. Logical start maps to
                                left in LTR and right in RTL.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>06</span>
                                <b>
                                    Why might <code>mx-auto</code> fail to visibly center an
                                    element?
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> The element may have no constrained width,
                                may fill the parent already, or may not be a block-level box. Give a
                                block a width smaller than its parent, or use flex/grid alignment
                                for a child in those layouts.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>07</span>
                                <b>Can padding use a negative spacing value?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> No. Negative margins can be enabled and
                                generated in Sass, but padding cannot be negative.
                            </p>
                        </details>
                    </div>
                </section>

                <section className={styles.challengeSection}>
                    <div className={styles.challengeIntro}>
                        <p className={styles.eyebrow}>10 / MINI CHALLENGE</p>
                        <h2>Build a tidy two-card feature grid.</h2>
                        <p>
                            Create a section with generous vertical padding, two cards with a
                            consistent gap, and comfortable inner padding. At medium width and
                            above, increase the card padding.
                        </p>
                        <div className={styles.challengePreview}>
                            <div>
                                <b>01</b>
                                <span>Clear card spacing</span>
                            </div>
                            <div>
                                <b>02</b>
                                <span>Predictable grid gap</span>
                            </div>
                        </div>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <CodeBlock label="SOLUTION">
                            {
                                '<section class="py-5">\n  <div class="container">\n    <div class="row g-3 g-md-4">\n      <article class="col-md-6 p-3 p-md-4">\n        <h2 class="mb-2">First feature</h2>\n        <p class="mb-0">Short supporting description.</p>\n      </article>\n      <article class="col-md-6 p-3 p-md-4">\n        <h2 class="mb-2">Second feature</h2>\n        <p class="mb-0">Short supporting description.</p>\n      </article>\n    </div>\n  </div>\n</section>'
                            }
                        </CodeBlock>
                        <p>
                            <FiCheck aria-hidden="true" /> The section owns vertical breathing room,
                            the row owns the child gap, and each card owns its internal spacing.
                        </p>
                    </div>
                </section>

                <section className={styles.accessSection}>
                    <div className={styles.accessHeading}>
                        <FiInfo aria-hidden="true" />
                        <div>
                            <p className={styles.eyebrow}>LAYOUT AND ACCESSIBILITY</p>
                            <h2>Spacing should support reading and interaction.</h2>
                        </div>
                    </div>
                    <div className={styles.accessGrid}>
                        <p>
                            Space can clarify groups and improve scanability, but it cannot repair
                            confusing structure. Keep related controls visually grouped, leave
                            breathing room around text, and make interactive targets comfortable on
                            touch screens.
                        </p>
                        <ul>
                            <li>
                                <FiCheck aria-hidden="true" /> Use padding to keep text away from
                                card borders.
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Use gap for consistent space in flex
                                and grid groups.
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Keep responsive spacing readable at
                                zoom and narrow widths.
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Avoid using empty elements only to
                                create visual space.
                            </li>
                        </ul>
                    </div>
                </section>

                <section className={styles.recapSection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Choose the property by where the space belongs.</h2>
                    </div>
                    <div className={styles.recapGrid}>
                        <span>
                            <b>m-*</b>
                            <small>outside the border</small>
                        </span>
                        <span>
                            <b>p-*</b>
                            <small>inside the border</small>
                        </span>
                        <span>
                            <b>mx-auto</b>
                            <small>horizontal auto margins</small>
                        </span>
                        <span>
                            <b>gap-*</b>
                            <small>between flex or grid children</small>
                        </span>
                        <span>
                            <b>p-md-*</b>
                            <small>responsive padding from md</small>
                        </span>
                    </div>
                </section>

                <nav className={styles.topicNavigation} aria-label="Utilities topic navigation">
                    <NavLink to="/utilities/sizing">
                        <FiArrowLeft aria-hidden="true" />
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>Sizing</b>
                        </span>
                    </NavLink>
                    <NavLink to="/utilities/text">
                        <span>
                            <small>NEXT TOPIC</small>
                            <b>Text</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default SpacingPage;
