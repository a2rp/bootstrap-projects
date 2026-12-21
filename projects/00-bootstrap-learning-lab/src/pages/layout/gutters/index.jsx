import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiGrid,
    FiMove,
    FiSliders,
    FiBox,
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

const directionsExample = [
    '<div class="row gx-4 gy-3">',
    '  <div class="col-6">Horizontal and vertical gap</div>',
    '  <div class="col-6">Horizontal and vertical gap</div>',
    '  <div class="col-6">New row, with vertical gap</div>',
    '  <div class="col-6">New row, with vertical gap</div>',
    "</div>",
].join("\n");

const responsiveExample = [
    '<div class="row g-2 g-md-4">',
    '  <div class="col-6">Compact gap on phones</div>',
    '  <div class="col-6">Larger gap from md</div>',
    "</div>",
].join("\n");

const overflowExample = [
    '<div class="container px-4">',
    '  <div class="row gx-5">',
    '    <div class="col">First item</div>',
    '    <div class="col">Second item</div>',
    "  </div>",
    "</div>",
    "",
    '<div class="container overflow-hidden">',
    '  <div class="row gx-5">',
    '    <div class="col">Alternative wrapper</div>',
    '    <div class="col">Alternative wrapper</div>',
    "  </div>",
    "</div>",
].join("\n");

const zeroExample = [
    '<div class="row g-0">',
    '  <div class="col-6">Edge-to-edge panel</div>',
    '  <div class="col-6">No gutter between columns</div>',
    "</div>",
].join("\n");

const sassExample = [
    "$gutters: (",
    "  0: 0,",
    "  1: $spacer * .25,",
    "  2: $spacer * .5,",
    "  3: $spacer,",
    "  4: $spacer * 1.5,",
    "  5: $spacer * 3",
    ");",
].join("\n");

const Gutters = () => (
    <article className={styles.page}>
        <div className={styles.content}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">Home</NavLink>
                <span aria-hidden="true">/</span>
                <NavLink to="/layout">Layout</NavLink>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Gutters</span>
            </nav>

            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>
                        <FiGrid aria-hidden="true" /> LAYOUT / 05
                    </p>
                    <h1>Give grid columns the space between them.</h1>
                    <p className={styles.heroText}>
                        Gutters are the horizontal and vertical spacing around Bootstrap grid
                        columns. Use a single class to adjust both directions, or tune each
                        direction independently.
                    </p>
                    <div className={styles.heroActions}>
                        <a href="#gutter-directions" className={styles.primaryAction}>
                            Explore gutter controls <FiArrowDown aria-hidden="true" />
                        </a>
                        <a
                            href="https://getbootstrap.com/docs/5.3/layout/gutters/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Official documentation <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div
                    className={styles.heroVisual}
                    aria-label="Grid columns separated by horizontal and vertical gutters"
                >
                    <div className={styles.visualHeading}>
                        <span>GRID COLUMNS</span>
                        <span>GUTTER SPACE</span>
                    </div>
                    <div className={styles.gutterCanvas}>
                        <div className={styles.gutterCard}>
                            <span>Column A</span>
                            <b>content</b>
                        </div>
                        <div className={styles.gutterCard}>
                            <span>Column B</span>
                            <b>content</b>
                        </div>
                        <div className={styles.gutterCard}>
                            <span>Column C</span>
                            <b>content</b>
                        </div>
                        <div className={styles.gutterCard}>
                            <span>Column D</span>
                            <b>content</b>
                        </div>
                    </div>
                    <div className={styles.gutterCallout}>
                        <i />
                        <span>Column padding creates the visible breathing room.</span>
                    </div>
                    <div className={styles.gutterLegend}>
                        <span>
                            <i className={styles.spaceSwatch} /> gutter
                        </span>
                        <span>
                            <i className={styles.contentSwatch} /> column content
                        </span>
                    </div>
                </div>
            </header>

            <section className={styles.introSection}>
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>WHAT IS A GUTTER?</p>
                    <h2>It is the gap that keeps neighboring columns apart.</h2>
                </div>
                <div className={styles.introCopy}>
                    <p>
                        Bootstrap creates gutters with horizontal padding on columns. The row uses
                        matching negative margins to keep the outside edges aligned with the
                        container. This is why a row normally belongs inside a container.
                    </p>
                    <p>
                        The default grid gutter is <code>1.5rem</code> wide. That means a column has
                        half of that space on each side. Change it with
                        <code> g-*</code> utilities instead of adding random margins to individual
                        columns.
                    </p>
                </div>
                <div className={styles.gutterMechanism}>
                    <div className={styles.mechanismRow}>
                        <span className={styles.outerMargin}>row edge</span>
                        <div className={styles.mechanismColumn}>
                            <i className={styles.padStart} />
                            <b>column content</b>
                            <i className={styles.padEnd} />
                        </div>
                        <div className={styles.mechanismColumn}>
                            <i className={styles.padStart} />
                            <b>column content</b>
                            <i className={styles.padEnd} />
                        </div>
                        <span className={styles.outerMargin}>row edge</span>
                    </div>
                    <div className={styles.mechanismCaption}>
                        <FiMove aria-hidden="true" />
                        <span>
                            Column padding forms the gap. The row offsets it at the outside edges.
                        </span>
                    </div>
                </div>
            </section>

            <section className={styles.directionsSection} id="gutter-directions">
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>THREE GUTTER DIRECTIONS</p>
                        <h2>Choose all sides, horizontal only, or vertical only.</h2>
                    </div>
                    <p>Use spacing values from Bootstrap's gutter scale.</p>
                </div>
                <div className={styles.directionGrid}>
                    <article>
                        <span className={styles.directionIcon}>
                            <FiGrid aria-hidden="true" />
                        </span>
                        <span className={styles.directionLabel}>BOTH DIRECTIONS</span>
                        <h3>
                            <code>.g-*</code>
                        </h3>
                        <p>Sets both horizontal and vertical spacing between columns.</p>
                        <div className={styles.directionDemo}>
                            <i />
                            <i />
                            <i />
                            <i />
                        </div>
                        <b>Example: g-3</b>
                    </article>
                    <article>
                        <span className={styles.directionIcon}>
                            <FiMove aria-hidden="true" />
                        </span>
                        <span className={styles.directionLabel}>HORIZONTAL ONLY</span>
                        <h3>
                            <code>.gx-*</code>
                        </h3>
                        <p>Changes the horizontal space between columns in each row.</p>
                        <div className={styles.directionDemo}>
                            <i className={styles.horizontalItem} />
                            <i className={styles.horizontalItem} />
                        </div>
                        <b>Example: gx-4</b>
                    </article>
                    <article>
                        <span className={styles.directionIcon}>
                            <FiArrowDown aria-hidden="true" />
                        </span>
                        <span className={styles.directionLabel}>VERTICAL ONLY</span>
                        <h3>
                            <code>.gy-*</code>
                        </h3>
                        <p>Sets the space between rows when columns wrap onto new lines.</p>
                        <div className={styles.directionDemo}>
                            <i />
                            <i />
                            <i />
                            <i />
                        </div>
                        <b>Example: gy-2</b>
                    </article>
                </div>
                <CodeBlock label="Combine horizontal and vertical gutter utilities">
                    {directionsExample}
                </CodeBlock>
            </section>

            <section className={styles.scaleSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>SPACING SCALE</p>
                        <h2>Choose a gutter size from 0 through 5.</h2>
                    </div>
                    <p>In Bootstrap 5.3, the default gutter width is 1.5rem.</p>
                </div>
                <div className={styles.scaleGrid}>
                    <div className={styles.scaleList}>
                        <div>
                            <code>g-0</code>
                            <span>0</span>
                            <i className={styles.scale0} />
                        </div>
                        <div>
                            <code>g-1</code>
                            <span>very small</span>
                            <i className={styles.scale1} />
                        </div>
                        <div>
                            <code>g-2</code>
                            <span>small</span>
                            <i className={styles.scale2} />
                        </div>
                        <div>
                            <code>g-3</code>
                            <span>default-like</span>
                            <i className={styles.scale3} />
                        </div>
                        <div>
                            <code>g-4</code>
                            <span>roomy</span>
                            <i className={styles.scale4} />
                        </div>
                        <div>
                            <code>g-5</code>
                            <span>wide</span>
                            <i className={styles.scale5} />
                        </div>
                    </div>
                    <div className={styles.scaleCard}>
                        <span className={styles.scaleCardTag}>VISUAL COMPARISON</span>
                        <div className={styles.scalePair}>
                            <div>
                                <i />
                                <i />
                                <i />
                            </div>
                            <b>g-1</b>
                        </div>
                        <div className={[styles.scalePair, styles.roomy].join(" ")}>
                            <div>
                                <i />
                                <i />
                                <i />
                            </div>
                            <b>g-4</b>
                        </div>
                        <p>
                            Use a value that leaves enough separation without wasting the available
                            content width.
                        </p>
                    </div>
                </div>
                <div className={styles.scaleNote}>
                    <FiCheck aria-hidden="true" />
                    <p>
                        Spacing utilities can be responsive too. For example,
                        <code> g-2 g-lg-4</code> uses a smaller gutter by default and a larger one
                        at lg and wider.
                    </p>
                </div>
            </section>

            <section className={styles.responsiveSection}>
                <div className={styles.responsiveCopy}>
                    <p className={styles.eyebrow}>RESPONSIVE GUTTERS</p>
                    <h2>Adjust spacing when the layout has more room.</h2>
                    <p>
                        Add a breakpoint infix to a gutter utility. The class applies from that
                        breakpoint upward. A practical pattern is tighter spacing on phones and more
                        generous spacing on a large screen.
                    </p>
                    <div className={styles.responsiveRecipe}>
                        <code>g-2</code>
                        <span>phone</span>
                        <FiArrowRight aria-hidden="true" />
                        <code>g-md-4</code>
                        <span>md and wider</span>
                    </div>
                </div>
                <div className={styles.responsiveVisual}>
                    <div className={styles.responsivePreview}>
                        <div>
                            <span>SMALL GAP</span>
                            <i />
                            <i />
                        </div>
                        <div>
                            <span>LARGER GAP</span>
                            <i />
                            <i />
                        </div>
                    </div>
                    <p>
                        Example class list: <code>g-2 g-md-4</code>
                    </p>
                </div>
                <CodeBlock label="Responsive gutters on a two-column row">
                    {responsiveExample}
                </CodeBlock>
            </section>

            <section className={styles.overflowSection}>
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>PREVENT UNWANTED OVERFLOW</p>
                    <h2>Large horizontal gutters may need more room around the row.</h2>
                    <p>
                        Rows use negative margins to balance column padding. A wide gutter can
                        extend beyond a tight parent. Increase the container's horizontal padding or
                        clip the row with an overflow wrapper.
                    </p>
                </div>
                <div className={styles.overflowGrid}>
                    <div className={styles.overflowVisual}>
                        <span className={styles.overflowLabel}>LARGE GX SPACING</span>
                        <div className={styles.parentBox}>
                            <div className={styles.overflowRow}>
                                <i>Column</i>
                                <i>Column</i>
                            </div>
                            <span className={styles.overflowMarker}>row extends beyond parent</span>
                        </div>
                        <div className={styles.overflowSolutions}>
                            <b>
                                <FiCheck aria-hidden="true" /> add matching parent padding
                            </b>
                            <b>
                                <FiCheck aria-hidden="true" /> or use overflow-hidden wrapper
                            </b>
                        </div>
                    </div>
                    <CodeBlock label="Two documented ways to handle a wide gutter">
                        {overflowExample}
                    </CodeBlock>
                </div>
                <div className={styles.warningNote}>
                    <FiBox aria-hidden="true" />
                    <p>
                        Do not add <code>overflow-hidden</code> everywhere by default. It can clip
                        dropdowns, shadows, and focus outlines. First try appropriate parent padding
                        or a smaller gutter.
                    </p>
                </div>
            </section>

            <section className={styles.zeroSection}>
                <div className={styles.zeroCopy}>
                    <p className={styles.eyebrow}>NO GUTTER</p>
                    <h2>Use g-0 for columns that should touch.</h2>
                    <p>
                        The <code>.g-0</code> utility removes the row's negative margins and the
                        horizontal padding from its immediate columns. This works well for
                        edge-to-edge image tiles or adjoining color panels.
                    </p>
                    <div className={styles.zeroPreview}>
                        <i>Panel A</i>
                        <i>Panel B</i>
                        <i>Panel C</i>
                    </div>
                    <small>Adjacent columns meet without an inter-column gap.</small>
                </div>
                <CodeBlock label="Remove gutters between two columns">{zeroExample}</CodeBlock>
            </section>

            <section className={styles.rowColsSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>GUTTERS WITH ROW-COLS</p>
                        <h2>Spacing also works with equal card collections.</h2>
                    </div>
                    <p>Pair responsive row-cols classes with responsive gutter values.</p>
                </div>
                <div className={styles.rowColsDemo}>
                    <div className={styles.collectionPreview}>
                        <span>GALLERY GRID</span>
                        <div>
                            <i />
                            <i />
                            <i />
                            <i />
                            <i />
                        </div>
                        <small>Cards stay separated as their count per row changes.</small>
                    </div>
                    <CodeBlock label="A responsive gallery with consistent gaps">
                        {[
                            '<div class="row row-cols-2 row-cols-lg-5 g-2 g-lg-3">',
                            '  <div class="col"><article class="card">Image 1</article></div>',
                            '  <div class="col"><article class="card">Image 2</article></div>',
                            '  <div class="col"><article class="card">Image 3</article></div>',
                            '  <div class="col"><article class="card">Image 4</article></div>',
                            '  <div class="col"><article class="card">Image 5</article></div>',
                            "</div>",
                        ].join("\n")}
                    </CodeBlock>
                </div>
            </section>

            <section className={styles.customSection}>
                <div className={styles.customCopy}>
                    <p className={styles.eyebrow}>CUSTOMIZE THE GUTTER SCALE</p>
                    <h2>Gutter utility classes come from a Sass map.</h2>
                    <p>
                        The <code>$gutters</code> map is based on the spacing scale. Change its
                        values before importing Bootstrap Sass, then compile again so the utility
                        classes use your chosen scale.
                    </p>
                    <div className={styles.customTip}>
                        <FiSliders aria-hidden="true" />
                        <span>Update the map before the Bootstrap import.</span>
                    </div>
                </div>
                <CodeBlock label="Example gutter map">{sassExample}</CodeBlock>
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
                            <span>01</span> Which utility changes horizontal and vertical gutters
                            together?
                        </summary>
                        <p>
                            <b>Answer:</b> Use <code>g-*</code>, such as <code>g-3</code>. It
                            controls gutter spacing in both directions.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>02</span> Which class changes only the horizontal gutter?
                        </summary>
                        <p>
                            <b>Answer:</b> Use <code>gx-*</code>, for example <code>gx-4</code>.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>03</span> Which class adds vertical space between wrapped rows?
                        </summary>
                        <p>
                            <b>Answer:</b> Use <code>gy-*</code>, such as <code>gy-3</code>.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>04</span> How can you use smaller gutters on phones and larger
                            ones from md?
                        </summary>
                        <p>
                            <b>Answer:</b> Add both classes to the row, such as{" "}
                            <code>g-2 g-md-4</code>. The md value applies at md and wider.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>05</span> Why can a wide gx value cause horizontal overflow?
                        </summary>
                        <p>
                            <b>Answer:</b> Rows use negative margins to offset the columns' side
                            padding. Add suitable horizontal padding to the parent or use an
                            overflow-hidden wrapper if appropriate.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>06</span> What does g-0 do?
                        </summary>
                        <p>
                            <b>Answer:</b> It removes gutters between columns by removing row
                            negative margins and horizontal padding from immediate row columns.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>07</span> Where should the gutter classes go?
                        </summary>
                        <p>
                            <b>Answer:</b> Put them on the <code>.row</code> that groups the
                            columns, not on each card inside the columns.
                        </p>
                    </details>
                </div>
            </section>

            <section className={styles.challengeSection}>
                <div className={styles.challengeHeader}>
                    <div>
                        <p className={styles.eyebrow}>MINI CHALLENGE</p>
                        <h2>Build a compact card grid that opens up on desktop.</h2>
                        <p>
                            Use two cards per row on narrow screens, four at large, a small gap by
                            default, and a wider gap at large screens.
                        </p>
                    </div>
                    <div className={styles.challengeIcon}>
                        <FiGrid aria-hidden="true" />
                    </div>
                </div>
                <CodeBlock label="One possible answer">
                    {[
                        '<div class="container">',
                        '  <div class="row row-cols-2 row-cols-lg-4 g-2 g-lg-4">',
                        '    <div class="col"><article class="card">One</article></div>',
                        '    <div class="col"><article class="card">Two</article></div>',
                        '    <div class="col"><article class="card">Three</article></div>',
                        '    <div class="col"><article class="card">Four</article></div>',
                        "  </div>",
                        "</div>",
                    ].join("\n")}
                </CodeBlock>
                <p className={styles.challengeNote}>
                    <FiCheck aria-hidden="true" /> Gutter values and column counts can each change
                    responsively.
                </p>
            </section>

            <section className={styles.referenceSection}>
                <div>
                    <p className={styles.eyebrow}>KEEP LEARNING</p>
                    <h2>Official Bootstrap references</h2>
                    <p>
                        See gutter behavior, examples, and Sass settings for the Bootstrap version
                        used in your project.
                    </p>
                </div>
                <div className={styles.referenceLinks}>
                    <a
                        href="https://getbootstrap.com/docs/5.3/layout/gutters/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Bootstrap gutters <FiExternalLink aria-hidden="true" />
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
                <NavLink to="/layout/columns" className={styles.previousLink}>
                    <span>PREVIOUS LESSON</span>
                    <b>
                        <FiArrowRight aria-hidden="true" /> Columns
                    </b>
                </NavLink>
                <NavLink to="/layout/css-grid" className={styles.nextLink}>
                    <span>NEXT LESSON</span>
                    <b>
                        CSS Grid <FiArrowRight aria-hidden="true" />
                    </b>
                </NavLink>
            </nav>
        </div>
    </article>
);

export default Gutters;
