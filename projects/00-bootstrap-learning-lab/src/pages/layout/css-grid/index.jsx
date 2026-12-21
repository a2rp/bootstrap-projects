import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiGrid,
    FiMove,
    FiSliders,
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

const enableExample = [
    "$enable-grid-classes: false;",
    "$enable-cssgrid: true;",
    "",
    '@import "bootstrap/scss/bootstrap";',
].join("\n");

const basicExample = [
    '<div class="grid" style="--bs-columns: 3;">',
    "  <div>First item</div>",
    "  <div>Second item</div>",
    "  <div>Third item</div>",
    "</div>",
].join("\n");

const spanExample = [
    '<div class="grid" style="--bs-columns: 12; --bs-gap: 1rem;">',
    '  <div class="g-col-8">Main content</div>',
    '  <aside class="g-col-4">Sidebar</aside>',
    '  <div class="g-col-6">Half width</div>',
    '  <div class="g-col-6">Half width</div>',
    "</div>",
].join("\n");

const responsiveExample = [
    '<div class="grid">',
    '  <article class="g-col-12 g-col-md-6 g-col-xl-4">First card</article>',
    '  <article class="g-col-12 g-col-md-6 g-col-xl-4">Second card</article>',
    '  <article class="g-col-12 g-col-md-6 g-col-xl-4">Third card</article>',
    "</div>",
].join("\n");

const placementExample = [
    '<div class="grid" style="--bs-rows: 3; --bs-columns: 3;">',
    "  <div>Auto placed item</div>",
    '  <div class="g-start-2" style="grid-row: 2">Start in column 2</div>',
    '  <div class="g-start-3" style="grid-row: 3">Start in column 3</div>',
    "</div>",
].join("\n");

const nestedExample = [
    '<div class="grid" style="--bs-columns: 12;">',
    '  <main class="g-col-8">',
    "    Main area",
    '    <div class="grid" style="--bs-columns: 6; --bs-gap: .5rem;">',
    '      <div class="g-col-3">Nested item</div>',
    '      <div class="g-col-3">Nested item</div>',
    "    </div>",
    "  </main>",
    '  <aside class="g-col-4">Sidebar</aside>',
    "</div>",
].join("\n");

const variablesExample = [
    '<div class="grid" style="--bs-columns: 10; --bs-gap: .5rem 1.25rem;">',
    '  <div class="g-col-6">Six columns</div>',
    '  <div class="g-col-4">Four columns</div>',
    "</div>",
].join("\n");

const CssGrid = () => (
    <article className={styles.page}>
        <div className={styles.content}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">Home</NavLink>
                <span aria-hidden="true">/</span>
                <NavLink to="/layout">Layout</NavLink>
                <span aria-hidden="true">/</span>
                <span aria-current="page">CSS Grid</span>
            </nav>

            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>
                        <FiGrid aria-hidden="true" /> LAYOUT / 06
                    </p>
                    <h1>Build layouts with Bootstrap's optional CSS Grid.</h1>
                    <p className={styles.heroText}>
                        Bootstrap offers an alternate grid based on native CSS Grid. Enable it
                        through Sass, then use <code>.grid</code> and
                        <code> .g-col-*</code> classes to place content in rows and columns.
                    </p>
                    <div className={styles.heroActions}>
                        <a href="#enable-css-grid" className={styles.primaryAction}>
                            See how to enable it <FiArrowDown aria-hidden="true" />
                        </a>
                        <a
                            href="https://getbootstrap.com/docs/5.3/layout/css-grid/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Official documentation <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div
                    className={styles.heroVisual}
                    aria-label="Bootstrap CSS Grid with twelve tracks and spanning items"
                >
                    <div className={styles.visualTop}>
                        <span>CSS GRID</span>
                        <span>EXPERIMENTAL AND OPT-IN IN BOOTSTRAP 5.3</span>
                    </div>
                    <div className={styles.heroTracks}>
                        {Array.from({ length: 12 }, (_, index) => (
                            <i key={index}>{index + 1}</i>
                        ))}
                    </div>
                    <div className={styles.heroSpans}>
                        <div className={styles.heroSpanWide}>
                            <b>g-col-8</b>
                            <span>main content</span>
                        </div>
                        <div className={styles.heroSpanNarrow}>
                            <b>g-col-4</b>
                            <span>sidebar</span>
                        </div>
                    </div>
                    <div className={styles.heroNote}>
                        <FiMove aria-hidden="true" /> Items span grid tracks with grid-column.
                    </div>
                </div>
            </header>

            <section className={styles.warningSection}>
                <div className={styles.warningIcon}>
                    <FiSliders aria-hidden="true" />
                </div>
                <div>
                    <p className={styles.eyebrow}>IMPORTANT: OPTIONAL SETUP</p>
                    <h2>In Bootstrap 5.3, CSS Grid is experimental and disabled by default.</h2>
                    <p>
                        Enable the CSS Grid Sass option and disable the default grid classes, then
                        recompile Bootstrap. If you use the regular compiled Bootstrap CSS without
                        that setup, <code>.grid</code> and
                        <code> .g-col-*</code> will not be available.
                    </p>
                </div>
            </section>

            <section className={styles.enableSection} id="enable-css-grid">
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>STEP 1 / ENABLE THE ALTERNATE GRID</p>
                    <h2>Turn on CSS Grid in your Sass configuration.</h2>
                    <p>
                        Set these variables before importing Bootstrap's Sass entry point, then
                        build the CSS again.
                    </p>
                </div>
                <div className={styles.enableGrid}>
                    <CodeBlock label="Sass options before the Bootstrap import">
                        {enableExample}
                    </CodeBlock>
                    <aside className={styles.enableTip}>
                        <FiCheck aria-hidden="true" />
                        <h3>What these options do</h3>
                        <p>
                            <code>$enable-grid-classes: false</code> turns off the default
                            <code> .row</code> and <code>.col-*</code> class system.
                            <code> $enable-cssgrid: true</code> generates Bootstrap's optional CSS
                            Grid classes.
                        </p>
                        <span>
                            Use one system intentionally. They have different classes and behavior.
                        </span>
                    </aside>
                </div>
            </section>

            <section className={styles.differenceSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>TWO GRID SYSTEMS, DIFFERENT BEHAVIOR</p>
                        <h2>Do not mix up Bootstrap's flexbox grid with its CSS Grid option.</h2>
                    </div>
                    <p>Both arrange content, but their classes and spacing model differ.</p>
                </div>
                <div className={styles.comparisonTable}>
                    <div className={styles.comparisonHead}>
                        <span>FEATURE</span>
                        <b>Default flexbox grid</b>
                        <b>Optional CSS Grid</b>
                    </div>
                    <div>
                        <span>Parent class</span>
                        <code>.row</code>
                        <code>.grid</code>
                    </div>
                    <div>
                        <span>Item sizing</span>
                        <code>.col-*</code>
                        <code>.g-col-*</code>
                    </div>
                    <div>
                        <span>Layout engine</span>
                        <b>Flexbox</b>
                        <b>CSS Grid</b>
                    </div>
                    <div>
                        <span>Spacing</span>
                        <b>Gutters and column padding</b>
                        <b>CSS Grid gap</b>
                    </div>
                    <div>
                        <span>Default status</span>
                        <b>Enabled by default</b>
                        <b>Opt-in for Bootstrap 5.3</b>
                    </div>
                </div>
                <div className={styles.differenceNote}>
                    <FiCheck aria-hidden="true" />
                    <p>
                        Pick the grid that matches the project. The examples on this page use
                        Bootstrap's optional CSS Grid classes.
                    </p>
                </div>
            </section>

            <section className={styles.basicSection}>
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>STEP 2 / CREATE YOUR FIRST GRID</p>
                    <h2>Start with a .grid parent and its direct children.</h2>
                    <p>
                        The default grid has twelve columns. Set a local
                        <code> --bs-columns</code> value to change the track count for one grid.
                        Direct children become grid items even if you do not add explicit column
                        classes.
                    </p>
                </div>
                <div className={styles.basicGrid}>
                    <CodeBlock label="Three equal tracks">{basicExample}</CodeBlock>
                    <div className={styles.basicPreview}>
                        <span className={styles.previewLabel}>3 TRACKS</span>
                        <div>
                            <i>First item</i>
                            <i>Second item</i>
                            <i>Third item</i>
                        </div>
                        <p>Each child auto-places into a track.</p>
                    </div>
                </div>
            </section>

            <section className={styles.spansSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>SPAN TRACKS</p>
                        <h2>Use g-col classes to choose how many tracks an item spans.</h2>
                    </div>
                    <p>These classes use grid-column span, not percentage widths.</p>
                </div>
                <div className={styles.spanGrid}>
                    <CodeBlock label="Eight plus four, then two equal halves">
                        {spanExample}
                    </CodeBlock>
                    <div className={styles.spanPreview}>
                        <div className={styles.spanRow}>
                            <b>g-col-8</b>
                            <b>g-col-4</b>
                        </div>
                        <div className={styles.spanRow}>
                            <b>g-col-6</b>
                            <b>g-col-6</b>
                        </div>
                        <span>Each row fills the available twelve tracks.</span>
                    </div>
                </div>
                <div className={styles.spanFormula}>
                    <span>
                        <code>g-col-8</code>
                        <small>span eight tracks</small>
                    </span>
                    <FiArrowRight aria-hidden="true" />
                    <span>
                        <code>g-col-4</code>
                        <small>span four tracks</small>
                    </span>
                    <FiArrowRight aria-hidden="true" />
                    <b>eight plus four fills twelve</b>
                </div>
            </section>

            <section className={styles.responsiveSection}>
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>RESPONSIVE GRID SPANS</p>
                    <h2>Change item spans at Bootstrap breakpoints.</h2>
                    <p>
                        Use responsive <code>g-col-*</code> classes to adjust the span from a
                        breakpoint upward. Start with a single column on a narrow screen, then place
                        more cards side by side.
                    </p>
                </div>
                <div className={styles.responsiveGrid}>
                    <CodeBlock label="One, two, then three cards across">
                        {responsiveExample}
                    </CodeBlock>
                    <div className={styles.responsivePreview}>
                        <div>
                            <span>PHONE</span>
                            <b>g-col-12</b>
                            <i className={styles.fullSpan} />
                        </div>
                        <div>
                            <span>MEDIUM</span>
                            <b>g-col-md-6</b>
                            <i className={styles.halfSpan} />
                        </div>
                        <div>
                            <span>EXTRA LARGE</span>
                            <b>g-col-xl-4</b>
                            <i className={styles.thirdSpan} />
                        </div>
                        <p>Breakpoint suffixes control the span at that tier and above.</p>
                    </div>
                </div>
            </section>

            <section className={styles.placementSection}>
                <div className={styles.placementCopy}>
                    <p className={styles.eyebrow}>CONTROL START AND ROW PLACEMENT</p>
                    <h2>Place an item on a particular grid line.</h2>
                    <p>
                        Use <code>.g-start-*</code> to choose a starting column. When needed, set
                        the grid row with CSS. Explicit placement is useful for dashboards and
                        asymmetric layouts, but normal auto-placement is simpler for most card
                        lists.
                    </p>
                    <div className={styles.placementDemo}>
                        <div>
                            <span>ROW 1</span>
                            <b>auto placed</b>
                        </div>
                        <div>
                            <span>ROW 2</span>
                            <i />
                            <b>starts at track 2</b>
                        </div>
                        <div>
                            <span>ROW 3</span>
                            <i />
                            <i />
                            <b>starts at track 3</b>
                        </div>
                    </div>
                </div>
                <CodeBlock label="Set a grid row and starting track">{placementExample}</CodeBlock>
            </section>

            <section className={styles.gapSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>GAPS REPLACE GUTTERS</p>
                        <h2>CSS Grid uses gap instead of row gutters.</h2>
                    </div>
                    <p>There are no row negative margins or column padding gutters here.</p>
                </div>
                <div className={styles.gapGrid}>
                    <div className={styles.gapPreview}>
                        <span className={styles.previewLabel}>--bs-gap: .5rem 1.25rem</span>
                        <div>
                            <i>Item</i>
                            <i>Item</i>
                            <i>Item</i>
                            <i>Item</i>
                        </div>
                        <p>Set one gap for both axes or a pair for row and column gaps.</p>
                    </div>
                    <CodeBlock label="Set columns and gap on a local grid">
                        {variablesExample}
                    </CodeBlock>
                </div>
                <div className={styles.variablesStrip}>
                    <article>
                        <code>--bs-columns</code>
                        <span>number of template columns</span>
                        <b>default: 12</b>
                    </article>
                    <article>
                        <code>--bs-rows</code>
                        <span>number of template rows</span>
                        <b>default: 1</b>
                    </article>
                    <article>
                        <code>--bs-gap</code>
                        <span>space between tracks</span>
                        <b>default: 1.5rem</b>
                    </article>
                </div>
            </section>

            <section className={styles.nestingSection}>
                <div className={styles.nestingCopy}>
                    <p className={styles.eyebrow}>NESTED CSS GRIDS</p>
                    <h2>A grid item can become its own grid container.</h2>
                    <p>
                        Put another <code>.grid</code> inside a grid item to create a nested layout.
                        Set a fresh <code>--bs-columns</code> value when the inner grid needs a
                        different number of tracks.
                    </p>
                    <div className={styles.nestingDiagram}>
                        <div className={styles.outerGrid}>
                            <span>Outer item</span>
                            <div className={styles.innerGrid}>
                                <i>Nested item</i>
                                <i>Nested item</i>
                            </div>
                        </div>
                    </div>
                </div>
                <CodeBlock label="A nested grid with its own track count">
                    {nestedExample}
                </CodeBlock>
            </section>

            <section className={styles.customSection}>
                <div className={styles.customCopy}>
                    <p className={styles.eyebrow}>CUSTOMIZE THE GRID LOCALLY</p>
                    <h2>Use CSS variables for one-off layout changes.</h2>
                    <p>
                        Set <code>--bs-columns</code> and <code>--bs-gap</code> on a specific grid
                        to alter its track count and spacing. The variables affect that grid
                        instance rather than every grid on the site.
                    </p>
                    <div className={styles.tipLine}>
                        <FiCheck aria-hidden="true" />
                        <span>
                            Use inline custom properties for small local examples, or put them in a
                            CSS class for reusable production styles.
                        </span>
                    </div>
                </div>
                <div className={styles.customVisual}>
                    <div>
                        <span>DEFAULT</span>
                        <b>12 tracks</b>
                        <i />
                    </div>
                    <FiArrowRight aria-hidden="true" />
                    <div>
                        <span>LOCAL GRID</span>
                        <b>10 tracks</b>
                        <i className={styles.tenTracks} />
                    </div>
                </div>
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
                            <span>01</span> Is Bootstrap 5.3 CSS Grid enabled by default?
                        </summary>
                        <p>
                            <b>Answer:</b> No. It is experimental and opt-in in Bootstrap 5.3.
                            Enable <code>$enable-cssgrid</code> in Sass and compile the stylesheet.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>02</span> What class starts a Bootstrap CSS Grid layout?
                        </summary>
                        <p>
                            <b>Answer:</b> Use <code>.grid</code> on the parent. Its immediate
                            children are grid items.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>03</span> What is the difference between .col-6 and .g-col-6?
                        </summary>
                        <p>
                            <b>Answer:</b> <code>.col-6</code> is for the default flexbox grid.{" "}
                            <code>.g-col-6</code> spans six tracks in the optional CSS Grid system.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>04</span> How do you give one grid three columns instead of
                            twelve?
                        </summary>
                        <p>
                            <b>Answer:</b> Set <code>--bs-columns: 3</code> on that{" "}
                            <code>.grid</code> element.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>05</span> Which property controls the space between CSS Grid
                            items?
                        </summary>
                        <p>
                            <b>Answer:</b> The CSS Grid <code>gap</code> property. Bootstrap exposes
                            a local <code>--bs-gap</code> variable for its grid.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>06</span> Where should you put a nested .grid?
                        </summary>
                        <p>
                            <b>Answer:</b> Inside an existing grid item. Set a new{" "}
                            <code>--bs-columns</code> value if the nested grid needs its own track
                            count.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>07</span> Does the CSS Grid use negative row margins like the
                            flexbox grid?
                        </summary>
                        <p>
                            <b>Answer:</b> No. It uses native grid gaps. There are no default
                            grid-row negative margins or column padding gutters.
                        </p>
                    </details>
                </div>
            </section>

            <section className={styles.challengeSection}>
                <div className={styles.challengeHeader}>
                    <div>
                        <p className={styles.eyebrow}>MINI CHALLENGE</p>
                        <h2>Build a responsive feature layout with CSS Grid.</h2>
                        <p>
                            Make one full-width feature on a phone, then a two-column feature and
                            side panel at md. Add a one-rem gap.
                        </p>
                    </div>
                    <div className={styles.challengeIcon}>
                        <FiGrid aria-hidden="true" />
                    </div>
                </div>
                <CodeBlock label="One possible answer">
                    {[
                        '<div class="grid" style="--bs-columns: 12; --bs-gap: 1rem;">',
                        '  <main class="g-col-12 g-col-md-8">',
                        "    <article>Featured content</article>",
                        "  </main>",
                        '  <aside class="g-col-12 g-col-md-4">',
                        "    Related content",
                        "  </aside>",
                        "</div>",
                    ].join("\n")}
                </CodeBlock>
                <p className={styles.challengeNote}>
                    <FiCheck aria-hidden="true" /> The responsive spans use all twelve tracks on
                    narrow screens, then split eight and four from md.
                </p>
            </section>

            <section className={styles.referenceSection}>
                <div>
                    <p className={styles.eyebrow}>KEEP LEARNING</p>
                    <h2>Official Bootstrap references</h2>
                    <p>
                        Use the version-specific reference when enabling the optional CSS Grid
                        system.
                    </p>
                </div>
                <div className={styles.referenceLinks}>
                    <a
                        href="https://getbootstrap.com/docs/5.3/layout/css-grid/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Bootstrap CSS Grid <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                        href="https://getbootstrap.com/docs/5.3/customize/options/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Bootstrap Sass options <FiExternalLink aria-hidden="true" />
                    </a>
                </div>
            </section>

            <nav className={styles.pageNavigation} aria-label="Lesson navigation">
                <NavLink to="/layout/gutters" className={styles.previousLink}>
                    <span>PREVIOUS LESSON</span>
                    <b>
                        <FiArrowRight aria-hidden="true" /> Gutters
                    </b>
                </NavLink>
                <NavLink to="/layout/layout-utilities" className={styles.nextLink}>
                    <span>NEXT LESSON</span>
                    <b>
                        Layout utilities <FiArrowRight aria-hidden="true" />
                    </b>
                </NavLink>
            </nav>
        </div>
    </article>
);

export default CssGrid;
