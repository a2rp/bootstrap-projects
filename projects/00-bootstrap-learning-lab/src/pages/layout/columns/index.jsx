import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiGrid,
    FiLayers,
    FiMove,
    FiAlignCenter,
    FiAlignLeft,
    FiAlignRight,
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

const numberedExample = [
    '<div class="row g-3">',
    '  <div class="col-8">Main content takes 8 units</div>',
    '  <aside class="col-4">Sidebar takes 4 units</aside>',
    "</div>",
].join("\n");

const responsiveExample = [
    '<div class="row g-3">',
    '  <article class="col-12 col-md-6 col-xl-4">Card one</article>',
    '  <article class="col-12 col-md-6 col-xl-4">Card two</article>',
    '  <article class="col-12 col-md-6 col-xl-4">Card three</article>',
    "</div>",
].join("\n");

const orderingExample = [
    '<div class="row">',
    '  <main class="col-12 col-md-8 order-2 order-md-1">',
    "    Main content",
    "  </main>",
    '  <aside class="col-12 col-md-4 order-1 order-md-2">',
    "    Related links",
    "  </aside>",
    "</div>",
].join("\n");

const offsetExample = [
    '<div class="row">',
    '  <div class="col-md-4 offset-md-2">',
    "    Four units, after a two-unit offset",
    "  </div>",
    "</div>",
    "",
    '<div class="row">',
    '  <div class="col-md-4">Left</div>',
    '  <div class="col-md-4 ms-auto">Pushed to the end</div>',
    "</div>",
].join("\n");

const alignExample = [
    '<div class="row align-items-center">',
    '  <div class="col">Aligned to the row center</div>',
    '  <div class="col align-self-end">Aligned to the bottom</div>',
    "</div>",
    "",
    '<div class="row justify-content-center">',
    '  <div class="col-4">Centered horizontally</div>',
    "</div>",
].join("\n");

const wrapExample = [
    '<div class="row">',
    '  <div class="col-9">Nine units</div>',
    '  <div class="col-4">Four units move to the next line</div>',
    '  <div class="col-6">This follows the wrapped column</div>',
    "</div>",
].join("\n");

const Columns = () => (
    <article className={styles.page}>
        <div className={styles.content}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">Home</NavLink>
                <span aria-hidden="true">/</span>
                <NavLink to="/layout">Layout</NavLink>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Columns</span>
            </nav>

            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>
                        <FiGrid aria-hidden="true" /> LAYOUT / 04
                    </p>
                    <h1>Size, align, and arrange each column.</h1>
                    <p className={styles.heroText}>
                        Columns are the flexible pieces inside a Bootstrap row. Choose their widths,
                        change those widths at breakpoints, align their contents, or reorder them
                        for different layouts.
                    </p>
                    <div className={styles.heroActions}>
                        <a href="#column-sizing" className={styles.primaryAction}>
                            Explore column options <FiArrowDown aria-hidden="true" />
                        </a>
                        <a
                            href="https://getbootstrap.com/docs/5.3/layout/columns/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Official documentation <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div
                    className={styles.heroVisual}
                    aria-label="Column sizing and arrangement preview"
                >
                    <div className={styles.visualTop}>
                        <span>ONE ROW</span>
                        <span>TWELVE UNITS</span>
                    </div>
                    <div className={styles.heroGrid}>
                        <div className={styles.heroMain}>
                            <b>8</b>
                            <span>Main content</span>
                        </div>
                        <div className={styles.heroAside}>
                            <b>4</b>
                            <span>Sidebar</span>
                        </div>
                    </div>
                    <div className={styles.heroResponsive}>
                        <div>
                            <span>PHONE</span>
                            <b>12 + 12</b>
                            <small>stacked</small>
                        </div>
                        <FiArrowRight aria-hidden="true" />
                        <div>
                            <span>DESKTOP</span>
                            <b>8 + 4</b>
                            <small>side by side</small>
                        </div>
                    </div>
                    <p>
                        <FiLayers aria-hidden="true" /> Column spans add up within each row.
                    </p>
                </div>
            </header>

            <section className={styles.introSection}>
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>COLUMNS IN THE GRID</p>
                    <h2>Every column is a flexible box inside a row.</h2>
                </div>
                <div className={styles.introCopy}>
                    <p>
                        Put page content inside a column so Bootstrap can manage its width, gutter
                        padding, and wrapping. Columns use flexbox, which also gives you alignment
                        and ordering tools.
                    </p>
                    <p>
                        Use plain <code>.col</code> for an equal share, a numbered class such as{" "}
                        <code>.col-4</code> for a known fraction, or
                        <code> .col-auto</code> when the content should determine its width.
                        Responsive variants let the layout change as the viewport grows.
                    </p>
                </div>
                <div className={styles.columnPrinciples}>
                    <article>
                        <span>01</span>
                        <FiGrid aria-hidden="true" />
                        <b>Choose a width</b>
                        <small>equal, numbered, or content-sized</small>
                    </article>
                    <article>
                        <span>02</span>
                        <FiMove aria-hidden="true" />
                        <b>Adjust by breakpoint</b>
                        <small>stack first, expand later</small>
                    </article>
                    <article>
                        <span>03</span>
                        <FiAlignCenter aria-hidden="true" />
                        <b>Align the content</b>
                        <small>row-level or column-level</small>
                    </article>
                </div>
            </section>

            <section className={styles.sizingSection} id="column-sizing">
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>NUMBERED COLUMN WIDTHS</p>
                        <h2>Use the number to claim part of the twelve-unit row.</h2>
                    </div>
                    <p>For example, 8 units plus 4 units make one complete row.</p>
                </div>
                <div className={styles.sizingGrid}>
                    <CodeBlock label="An eight-unit main area and four-unit sidebar">
                        {numberedExample}
                    </CodeBlock>
                    <div className={styles.spanCard}>
                        <div className={styles.spanCardLabel}>8 + 4 = 12</div>
                        <div className={styles.spanTrack}>
                            <div className={styles.spanEight}>8 units</div>
                            <div className={styles.spanFour}>4 units</div>
                        </div>
                        <div className={styles.spanRuler}>
                            {Array.from({ length: 12 }, (_, index) => (
                                <i key={index} />
                            ))}
                        </div>
                        <p>
                            Each numbered class is a fraction of the row, not a fixed pixel width.
                        </p>
                    </div>
                </div>
                <div className={styles.fractionExamples}>
                    <div>
                        <b>
                            <code>.col-3</code>
                        </b>
                        <span>25%</span>
                        <i className={styles.fractionQuarter} />
                    </div>
                    <div>
                        <b>
                            <code>.col-4</code>
                        </b>
                        <span>one third</span>
                        <i className={styles.fractionThird} />
                    </div>
                    <div>
                        <b>
                            <code>.col-6</code>
                        </b>
                        <span>50%</span>
                        <i className={styles.fractionHalf} />
                    </div>
                    <div>
                        <b>
                            <code>.col-9</code>
                        </b>
                        <span>75%</span>
                        <i className={styles.fractionThreeQuarter} />
                    </div>
                </div>
            </section>

            <section className={styles.sizingModesSection}>
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>THREE COMMON SIZING MODES</p>
                    <h2>Pick the class that matches how much control you need.</h2>
                </div>
                <div className={styles.modeGrid}>
                    <article>
                        <span className={styles.modeNumber}>01 / AUTO-LAYOUT</span>
                        <h3>
                            <code>.col</code>
                        </h3>
                        <p>Sibling columns with no number divide the available row width evenly.</p>
                        <div className={styles.modePreview}>
                            <i />
                            <i />
                            <i />
                        </div>
                        <b>Use for equal siblings</b>
                    </article>
                    <article>
                        <span className={styles.modeNumber}>02 / NUMBERED</span>
                        <h3>
                            <code>.col-*</code>
                        </h3>
                        <p>
                            Choose an exact share of the twelve-unit row, such as one half or one
                            third.
                        </p>
                        <div className={styles.modePreview}>
                            <i className={styles.modeWide} />
                            <i />
                        </div>
                        <b>Use for known proportions</b>
                    </article>
                    <article>
                        <span className={styles.modeNumber}>03 / CONTENT-SIZED</span>
                        <h3>
                            <code>.col-auto</code>
                        </h3>
                        <p>
                            The column takes the width its contents need. Other columns can fill the
                            rest.
                        </p>
                        <div className={styles.modePreview}>
                            <i className={styles.modeAuto}>Button</i>
                            <i />
                        </div>
                        <b>Use for compact controls</b>
                    </article>
                </div>
            </section>

            <section className={styles.responsiveSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>RESPONSIVE WIDTHS</p>
                        <h2>Give the same column different widths at different tiers.</h2>
                    </div>
                    <p>Each breakpoint class applies from its minimum width upward.</p>
                </div>
                <div className={styles.responsiveGrid}>
                    <CodeBlock label="Stack on phones, split at md, use thirds at xl">
                        {responsiveExample}
                    </CodeBlock>
                    <div className={styles.responsiveDemo}>
                        <div className={styles.demoWidths}>
                            <article>
                                <span>PHONE</span>
                                <b>12 units</b>
                                <i className={styles.demoFull} />
                            </article>
                            <article>
                                <span>TABLET</span>
                                <b>6 units</b>
                                <i className={styles.demoHalf} />
                            </article>
                            <article>
                                <span>DESKTOP</span>
                                <b>4 units</b>
                                <i className={styles.demoThird} />
                            </article>
                        </div>
                        <p>
                            Base class first, then add a breakpoint class when the content can sit
                            side by side.
                        </p>
                    </div>
                </div>
                <div className={styles.classSequence}>
                    <span>
                        <code>col-12</code>
                        <small>full width</small>
                    </span>
                    <FiArrowRight aria-hidden="true" />
                    <span>
                        <code>col-md-6</code>
                        <small>half width</small>
                    </span>
                    <FiArrowRight aria-hidden="true" />
                    <span>
                        <code>col-xl-4</code>
                        <small>one third</small>
                    </span>
                </div>
            </section>

            <section className={styles.orderSection}>
                <div className={styles.orderCopy}>
                    <p className={styles.eyebrow}>VISUAL ORDER</p>
                    <h2>Reorder columns at a breakpoint when the design needs it.</h2>
                    <p>
                        The <code>.order-*</code> utilities change visual order while the document
                        order stays the same. Keep keyboard and screen-reader reading order
                        sensible, and use visual reordering only when it still matches the content's
                        meaning.
                    </p>
                    <div className={styles.orderVisual}>
                        <div>
                            <span>SMALL SCREEN</span>
                            <b>Related links</b>
                            <FiArrowDown aria-hidden="true" />
                            <b>Main content</b>
                        </div>
                        <FiArrowRight aria-hidden="true" />
                        <div>
                            <span>MEDIUM AND UP</span>
                            <b>Main content</b>
                            <FiArrowDown aria-hidden="true" />
                            <b>Related links</b>
                        </div>
                    </div>
                </div>
                <CodeBlock label="Change visual order from md upward">{orderingExample}</CodeBlock>
            </section>

            <section className={styles.offsetSection}>
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>OFFSETS AND AUTO MARGINS</p>
                    <h2>Leave space before a column or push it toward an edge.</h2>
                    <p>
                        Offset classes move a column by a known number of grid units. Margin
                        utilities are flexible when you want a column pushed away from a sibling.
                    </p>
                </div>
                <div className={styles.offsetGrid}>
                    <div className={styles.offsetPreview}>
                        <span className={styles.previewLabel}>OFFSET BY TWO UNITS</span>
                        <div className={styles.offsetTrack}>
                            <i className={styles.offsetSpace} />
                            <b>col-md-4</b>
                        </div>
                        <div className={styles.offsetScale}>
                            {Array.from({ length: 12 }, (_, index) => (
                                <i key={index} />
                            ))}
                        </div>
                        <p>
                            Two empty units plus four occupied units. Remaining units stay unused.
                        </p>
                    </div>
                    <CodeBlock label="Offset classes and auto margin">{offsetExample}</CodeBlock>
                </div>
            </section>

            <section className={styles.alignSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>ALIGN THE COLUMNS</p>
                        <h2>Use flexbox utilities for horizontal and vertical alignment.</h2>
                    </div>
                    <p>Align every item on the row or adjust one column on its own.</p>
                </div>
                <div className={styles.alignGrid}>
                    <div className={styles.alignPreview}>
                        <div className={styles.alignRow}>
                            <span>
                                <FiAlignLeft aria-hidden="true" /> start
                            </span>
                            <span>
                                <FiAlignCenter aria-hidden="true" /> center
                            </span>
                            <span>
                                <FiAlignRight aria-hidden="true" /> end
                            </span>
                        </div>
                        <div className={styles.alignColumnDemo}>
                            <b>row align-items-center</b>
                            <div>
                                <i />
                                <i />
                                <i />
                            </div>
                        </div>
                        <div className={styles.alignLegend}>
                            <span>Row alignment</span>
                            <span>Individual column alignment</span>
                        </div>
                    </div>
                    <CodeBlock label="Align the row or one column">{alignExample}</CodeBlock>
                </div>
                <div className={styles.alignUtilities}>
                    <span>
                        <code>align-items-*</code>
                        <small>all columns vertically</small>
                    </span>
                    <span>
                        <code>align-self-*</code>
                        <small>one column vertically</small>
                    </span>
                    <span>
                        <code>justify-content-*</code>
                        <small>columns horizontally</small>
                    </span>
                </div>
            </section>

            <section className={styles.wrapSection}>
                <div className={styles.wrapCopy}>
                    <p className={styles.eyebrow}>WHEN THE ROW IS FULL</p>
                    <h2>Extra columns wrap to the next line.</h2>
                    <p>
                        If the next column would take the row past twelve units, Bootstrap moves it
                        to the next line as a whole column. The following columns continue filling
                        that new line.
                    </p>
                    <div className={styles.wrapMath}>
                        <b>9</b>
                        <span>+</span>
                        <b>4</b>
                        <span>=</span>
                        <strong>13 units</strong>
                        <FiArrowDown aria-hidden="true" />
                        <small>the four-unit column wraps</small>
                    </div>
                </div>
                <CodeBlock label="A total over twelve wraps to a new line">{wrapExample}</CodeBlock>
            </section>

            <section className={styles.practiceSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>PRACTICE AND CHECK YOURSELF</p>
                        <h2>Exercises with worked answers</h2>
                    </div>
                    <span className={styles.exerciseCount}>07 EXERCISES</span>
                </div>
                <div className={styles.exerciseList}>
                    <details>
                        <summary>
                            <span>01</span> How many units does .col-4 use?
                        </summary>
                        <p>
                            <b>Answer:</b> Four of twelve, which is one third of the row.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>02</span> Make an 8-unit content area beside a 4-unit sidebar.
                        </summary>
                        <p>
                            <b>Answer:</b> Put <code>.col-8</code> and <code>.col-4</code> columns
                            in the same row. Their spans total twelve.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>03</span> Which class gives a column the width of a short button?
                        </summary>
                        <p>
                            <b>Answer:</b> <code>.col-auto</code> sizes the column to the natural
                            width of its content.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>04</span> Make two columns stack on phones and split evenly at md.
                        </summary>
                        <p>
                            <b>Answer:</b> Give both columns <code>.col-12 col-md-6</code>. The base
                            width is full, then each takes half from md upward.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>05</span> What is the difference between an offset and ms-auto?
                        </summary>
                        <p>
                            <b>Answer:</b> An offset reserves a known number of grid units before
                            the column. <code>ms-auto</code> uses automatic start margin to push a
                            column away from earlier siblings.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>06</span> What happens when a row has a 9-unit column followed by
                            a 4-unit column?
                        </summary>
                        <p>
                            <b>Answer:</b> The total is thirteen, so the four-unit column wraps onto
                            a new line. Later columns continue from that line.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>07</span> Can .order-* change the DOM reading order?
                        </summary>
                        <p>
                            <b>Answer:</b> No. It changes visual order only. Keep the markup order
                            meaningful for keyboard and assistive technology users.
                        </p>
                    </details>
                </div>
            </section>

            <section className={styles.challengeSection}>
                <div className={styles.challengeHeader}>
                    <div>
                        <p className={styles.eyebrow}>MINI CHALLENGE</p>
                        <h2>Create a responsive article with a related-links panel.</h2>
                        <p>
                            On small screens, show the article first and related links below. From
                            md upward, use an eight-unit article and four-unit sidebar.
                        </p>
                    </div>
                    <div className={styles.challengeIcon}>
                        <FiLayers aria-hidden="true" />
                    </div>
                </div>
                <CodeBlock label="One possible answer">
                    {[
                        '<div class="container">',
                        '  <div class="row g-4">',
                        '    <main class="col-12 col-md-8 order-1">',
                        "      <article>Article content</article>",
                        "    </main>",
                        '    <aside class="col-12 col-md-4 order-2">',
                        "      Related links",
                        "    </aside>",
                        "  </div>",
                        "</div>",
                    ].join("\n")}
                </CodeBlock>
                <p className={styles.challengeNote}>
                    <FiCheck aria-hidden="true" /> Both columns are full width first. At md, the 8
                    and 4 spans sit side by side.
                </p>
            </section>

            <section className={styles.referenceSection}>
                <div>
                    <p className={styles.eyebrow}>KEEP LEARNING</p>
                    <h2>Official Bootstrap references</h2>
                    <p>
                        Check the column options and their responsive behavior in the Bootstrap
                        documentation.
                    </p>
                </div>
                <div className={styles.referenceLinks}>
                    <a
                        href="https://getbootstrap.com/docs/5.3/layout/columns/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Bootstrap columns <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                        href="https://getbootstrap.com/docs/5.3/layout/grid/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Bootstrap grid system <FiExternalLink aria-hidden="true" />
                    </a>
                </div>
            </section>

            <nav className={styles.pageNavigation} aria-label="Lesson navigation">
                <NavLink to="/layout/grid-system" className={styles.previousLink}>
                    <span>PREVIOUS LESSON</span>
                    <b>
                        <FiArrowRight aria-hidden="true" /> Grid system
                    </b>
                </NavLink>
                <NavLink to="/layout/gutters" className={styles.nextLink}>
                    <span>NEXT LESSON</span>
                    <b>
                        Gutters <FiArrowRight aria-hidden="true" />
                    </b>
                </NavLink>
            </nav>
        </div>
    </article>
);

export default Columns;
