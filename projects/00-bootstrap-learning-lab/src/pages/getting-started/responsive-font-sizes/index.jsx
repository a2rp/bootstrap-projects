import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiMaximize2,
    FiMonitor,
    FiSmartphone,
    FiTablet,
    FiType,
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

const generatedCss = `.feature-title {
  font-size: calc(1.475rem + 2.7vw);
}

@media (min-width: 1200px) {
  .feature-title {
    font-size: 3.5rem;
  }
}`;

const utilityExample = `<h1 class="display-4">A fluid display heading</h1>
<p class="fs-4">A Bootstrap font-size utility</p>
<p class="lead">A lead paragraph with a clear reading hierarchy.</p>`;

const customRfs = `// Bootstrap Sass mixins must be available before this rule.
.page-title {
  @include font-size(3.25rem);
  line-height: 1.05;
}

.feature-panel {
  @include rfs(2.5rem, border-radius);
  @include padding(1.75rem);
}`;

const disableRfs = `// Place before importing Bootstrap's Sass entry points.
$enable-rfs: false;

@import "bootstrap/scss/bootstrap";`;

const ResponsiveFontSizes = () => (
    <article className={styles.page}>
        <div className={styles.content}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">Home</NavLink>
                <span aria-hidden="true">/</span>
                <NavLink to="/getting-started">Getting started</NavLink>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Responsive font sizes</span>
            </nav>

            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>
                        <FiType aria-hidden="true" /> GETTING STARTED / 11
                    </p>
                    <h1>Let type scale with the screen.</h1>
                    <p className={styles.heroText}>
                        Bootstrap's Responsive Font Sizes engine, RFS, smoothly adjusts selected
                        values as the viewport changes, then caps them on larger screens. Learn how
                        to use Bootstrap's responsive type, add the Sass mixins to your own styles,
                        and check the result at real sizes.
                    </p>
                    <div className={styles.heroActions}>
                        <a className={styles.primaryButton} href="#how-rfs-works">
                            See how RFS works <FiArrowDown aria-hidden="true" />
                        </a>
                        <a
                            className={styles.textLink}
                            href="https://getbootstrap.com/docs/5.3/getting-started/rfs/"
                            rel="noreferrer"
                            target="_blank"
                        >
                            Official RFS guide <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div
                    aria-label="A heading scales across phone, tablet, and desktop viewport sizes"
                    className={styles.heroVisual}
                >
                    <div className={styles.visualTopline}>
                        <span>ONE TYPE RULE</span>
                        <span>THREE VIEWPORTS</span>
                    </div>
                    <div className={styles.typeFlow}>
                        <div className={styles.deviceCards}>
                            <div>
                                <FiSmartphone aria-hidden="true" />
                                <span>PHONE</span>
                                <strong className={styles.typeSmall}>Aa</strong>
                            </div>
                            <div>
                                <FiTablet aria-hidden="true" />
                                <span>TABLET</span>
                                <strong className={styles.typeMedium}>Aa</strong>
                            </div>
                            <div>
                                <FiMonitor aria-hidden="true" />
                                <span>DESKTOP</span>
                                <strong className={styles.typeLarge}>Aa</strong>
                            </div>
                        </div>
                        <div className={styles.typeScale}>
                            <i />
                            <FiMaximize2 aria-hidden="true" />
                            <i />
                        </div>
                    </div>
                    <div className={styles.visualFooter}>
                        <FiZap aria-hidden="true" /> fluid growth with a readable limit
                    </div>
                </div>
            </header>

            <div className={styles.quickFacts}>
                <div>
                    <FiZap aria-hidden="true" />
                    <span>
                        <strong>Fluid scaling</strong> Values adapt between viewport sizes
                    </span>
                </div>
                <div>
                    <FiType aria-hidden="true" />
                    <span>
                        <strong>Bootstrap enabled</strong> RFS is on by default in Bootstrap 5
                    </span>
                </div>
                <div>
                    <FiMaximize2 aria-hidden="true" />
                    <span>
                        <strong>Readable cap</strong> Large type stops growing at a limit
                    </span>
                </div>
            </div>

            <section aria-labelledby="how-rfs-works" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>01 / THE IDEA</p>
                    <h2 id="how-rfs-works">
                        RFS adjusts a value smoothly instead of jumping between sizes
                    </h2>
                    <p>
                        Responsive Font Sizes began as a font-size rescaling engine. Bootstrap's
                        implementation can also rescale selected spacing and other unit-based
                        properties. Sass converts a chosen value into a fluid CSS calculation using
                        relative and viewport units, then adds a media query that caps the value at
                        the intended maximum. The page can therefore feel balanced on a narrow phone
                        and a wide desktop without a long list of hand-written sizes.
                    </p>
                </div>
                <div className={styles.conceptGrid}>
                    <article>
                        <span>
                            <FiSmartphone aria-hidden="true" />
                        </span>
                        <h3>Small screens</h3>
                        <p>
                            Large headings become more compact so they fit better and wrap into
                            useful lines.
                        </p>
                    </article>
                    <article>
                        <span>
                            <FiZap aria-hidden="true" />
                        </span>
                        <h3>Fluid middle</h3>
                        <p>
                            The font size changes continuously as viewport width changes instead of
                            jumping at every breakpoint.
                        </p>
                    </article>
                    <article>
                        <span>
                            <FiMonitor aria-hidden="true" />
                        </span>
                        <h3>Large screens</h3>
                        <p>
                            A media query caps the value, so a heading does not keep growing
                            forever.
                        </p>
                    </article>
                </div>
                <aside className={styles.noteCard}>
                    <FiCheck aria-hidden="true" />
                    <p>
                        <strong>RFS is not a replacement for responsive layout.</strong> It handles
                        selected values. Still check line length, wrapping, spacing, and hierarchy
                        at narrow and wide widths.
                    </p>
                </aside>
            </section>

            <section aria-labelledby="bootstrap-defaults" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>02 / BOOTSTRAP DEFAULTS</p>
                    <h2 id="bootstrap-defaults">Bootstrap already uses RFS for many font sizes</h2>
                    <p>
                        In Bootstrap 5, RFS is enabled by default. It is used for responsive font
                        sizing in built-in typography such as headings and display headings. You can
                        often get a good responsive result by using the Bootstrap typography classes
                        instead of writing a custom media query for every heading.
                    </p>
                </div>
                <div className={styles.utilityLayout}>
                    <CodeBlock label="Bootstrap typography utilities">{utilityExample}</CodeBlock>
                    <div className={styles.utilityNotes}>
                        <article>
                            <span>DISPLAY</span>
                            <h3>.display-4</h3>
                            <p>Large display typography for a prominent page heading.</p>
                        </article>
                        <article>
                            <span>FONT SIZE</span>
                            <h3>.fs-4</h3>
                            <p>
                                A ready-made font-size utility that works in Bootstrap's type
                                system.
                            </p>
                        </article>
                        <article>
                            <span>LEAD</span>
                            <h3>.lead</h3>
                            <p>A paragraph style that gives introductory copy visual emphasis.</p>
                        </article>
                    </div>
                </div>
                <aside className={styles.tipCard}>
                    <FiCheck aria-hidden="true" />
                    <p>
                        <strong>Start with the built-in classes.</strong> They keep the page
                        consistent with Bootstrap's type scale. Add custom Sass only when the design
                        needs a value that the existing scale does not provide.
                    </p>
                </aside>
            </section>

            <section aria-labelledby="fluid-calculation" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>03 / UNDERSTAND THE OUTPUT</p>
                    <h2 id="fluid-calculation">
                        A fluid formula grows, then a media query caps it
                    </h2>
                    <p>
                        You write a simple Sass value such as <code>4rem</code>. RFS compiles it
                        into a CSS <code>calc()</code> expression that combines a base size with a
                        viewport contribution. At a large viewport threshold, a media query switches
                        to the maximum value. This generated CSS is why the browser can resize text
                        without Sass running in the browser.
                    </p>
                </div>
                <div className={styles.formulaPanel}>
                    <div>
                        <span>1 / INPUT</span>
                        <strong>4rem</strong>
                        <small>A maximum size chosen in Sass</small>
                    </div>
                    <div className={styles.formulaArrow}>
                        <FiArrowRight aria-hidden="true" />
                    </div>
                    <div>
                        <span>2 / FLUID VALUE</span>
                        <strong>calc(rem + vw)</strong>
                        <small>Grows as the viewport gets wider</small>
                    </div>
                    <div className={styles.formulaArrow}>
                        <FiArrowRight aria-hidden="true" />
                    </div>
                    <div>
                        <span>3 / CAP</span>
                        <strong>4rem</strong>
                        <small>Applied at the configured upper range</small>
                    </div>
                </div>
                <CodeBlock label="Example shape of compiled CSS">{generatedCss}</CodeBlock>
                <p className={styles.caption}>
                    The exact calc() coefficients depend on the configured value and RFS settings.
                    This illustrative output shows the fluid part and the large-screen cap.
                </p>
            </section>

            <section aria-labelledby="use-mixins" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>04 / USE RFS IN SASS</p>
                    <h2 id="use-mixins">Use Bootstrap's mixins in custom Sass</h2>
                    <p>
                        To use the RFS mixins, compile Bootstrap's source Sass with a Sass-aware
                        build tool. Import the Bootstrap Sass entry before your custom rules so the
                        mixins are available. The <code>font-size()</code> mixin is a shorthand for
                        responsive font sizing; the generic <code>rfs()</code> mixin accepts another
                        property name such as <code>border-radius</code>.
                    </p>
                </div>
                <div className={styles.codeGrid}>
                    <CodeBlock label="Custom Sass using RFS">{customRfs}</CodeBlock>
                    <div className={styles.mixinNotes}>
                        <article>
                            <span>FONT-SIZE MIXIN</span>
                            <code>@include font-size(3rem);</code>
                            <p>Apply RFS behavior to a font size.</p>
                        </article>
                        <article>
                            <span>GENERIC MIXIN</span>
                            <code>@include rfs(2rem, border-radius);</code>
                            <p>Pass the property when using RFS beyond its shorthand mixins.</p>
                        </article>
                        <article>
                            <span>OTHER SHORTHANDS</span>
                            <code>padding() and margin()</code>
                            <p>RFS includes helpers for common padding and margin properties.</p>
                        </article>
                    </div>
                </div>
                <aside className={styles.noteCard}>
                    <FiCheck aria-hidden="true" />
                    <p>
                        <strong>RFS mixins are Sass code.</strong> They must be compiled by Sass as
                        part of your build. Do not paste <code>@include</code> rules into a plain
                        CSS file or expect the browser to understand them.
                    </p>
                </aside>
            </section>

            <section aria-labelledby="where-use-rfs" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>05 / CHOOSE WHAT TO RESIZE</p>
                    <h2 id="where-use-rfs">Use fluid sizing where it improves the layout</h2>
                    <p>
                        RFS can help with a large page title, a card heading, or generous component
                        spacing. It is not necessary for every declaration. Tiny body text, icons,
                        borders, and carefully controlled dimensions may be better left at stable
                        values. Always inspect the result at different widths and with browser zoom.
                    </p>
                </div>
                <div className={styles.decisionGrid}>
                    <article className={styles.goodChoice}>
                        <span>GOOD FIT</span>
                        <h3>Prominent headings</h3>
                        <p>
                            Scale a large heading down on narrow screens so it stays readable and
                            avoids awkward overflow.
                        </p>
                    </article>
                    <article className={styles.goodChoice}>
                        <span>GOOD FIT</span>
                        <h3>Responsive spacing</h3>
                        <p>
                            Adjust generous padding or margins that feel oversized on a small
                            viewport.
                        </p>
                    </article>
                    <article className={styles.carefulChoice}>
                        <span>CHECK CAREFULLY</span>
                        <h3>Small text and controls</h3>
                        <p>
                            Do not let a fluid rule shrink important labels or interactive targets
                            below comfortable sizes.
                        </p>
                    </article>
                    <article className={styles.carefulChoice}>
                        <span>CHECK CAREFULLY</span>
                        <h3>Every property by default</h3>
                        <p>
                            More fluid declarations can make a design hard to predict. Resize only
                            values with a clear reason.
                        </p>
                    </article>
                </div>
            </section>

            <section aria-labelledby="configure-rfs" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>06 / CONFIGURE THE FEATURE</p>
                    <h2 id="configure-rfs">Keep RFS enabled or switch it off deliberately</h2>
                    <p>
                        Bootstrap's <code>$enable-rfs</code> Sass option is <code>true</code> by
                        default. If a project needs to disable global RFS behavior, set the variable
                        to
                        <code> false </code> before importing Bootstrap's Sass source and recompile.
                        This is a build-time choice; changing it in browser CSS does not disable the
                        Sass mixins after compilation.
                    </p>
                </div>
                <div className={styles.configLayout}>
                    <CodeBlock label="Set the option before Bootstrap imports">
                        {disableRfs}
                    </CodeBlock>
                    <div className={styles.configNotes}>
                        <article>
                            <span>ORDER MATTERS</span>
                            <p>
                                Define Sass variables before the Bootstrap import that consumes
                                them.
                            </p>
                        </article>
                        <article>
                            <span>RECOMPILE</span>
                            <p>
                                Run the Sass build again so generated CSS reflects the new option.
                            </p>
                        </article>
                        <article>
                            <span>DEFAULT FIRST</span>
                            <p>Keep the default unless you have measured a reason to change it.</p>
                        </article>
                    </div>
                </div>
                <aside className={styles.tipCard}>
                    <FiCheck aria-hidden="true" />
                    <p>
                        <strong>Do not disable RFS just to fix one heading.</strong> Use a more
                        suitable type utility or adjust that component's Sass. A global toggle
                        changes Bootstrap's responsive behavior more broadly.
                    </p>
                </aside>
            </section>

            <section aria-labelledby="test-type" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>07 / TEST RESPONSIVE TYPE</p>
                    <h2 id="test-type">
                        Check readability across widths, zoom, and content lengths
                    </h2>
                    <p>
                        Drag the browser width slowly and look for text that clips, collides, or
                        becomes too small. Test short and long headings, translated or user-provided
                        content, and a browser zoom level above 100 percent. Fluid scaling does not
                        remove the need for sensible line-height, max-width, and layout rules.
                    </p>
                </div>
                <div className={styles.testSteps}>
                    <article>
                        <span>01 / NARROW</span>
                        <h3>Start around phone width</h3>
                        <p>
                            Make sure the title wraps naturally and important copy remains
                            comfortable to read.
                        </p>
                    </article>
                    <article>
                        <span>02 / BETWEEN</span>
                        <h3>Resize gradually</h3>
                        <p>
                            Check that the fluid size changes smoothly and does not create sudden
                            layout jumps.
                        </p>
                    </article>
                    <article>
                        <span>03 / WIDE</span>
                        <h3>Look for the cap</h3>
                        <p>
                            Confirm headings stop growing and do not become difficult to scan on a
                            wide monitor.
                        </p>
                    </article>
                    <article>
                        <span>04 / ZOOM</span>
                        <h3>Increase browser zoom</h3>
                        <p>
                            Verify content reflows without horizontal scrolling or hidden controls.
                        </p>
                    </article>
                </div>
                <div className={styles.troubleshooting}>
                    <h3>Quick troubleshooting</h3>
                    <details>
                        <summary>The @include rule appears in my browser</summary>
                        <p>
                            Sass did not compile that file. Confirm the file uses a Sass extension
                            such as <code>.scss</code>, Sass is installed, and the stylesheet is
                            imported through your build tool.
                        </p>
                    </details>
                    <details>
                        <summary>My custom mixin is undefined</summary>
                        <p>
                            Import Bootstrap's Sass source before the rule that calls the mixin. A
                            compiled Bootstrap CSS file does not expose Sass mixins.
                        </p>
                    </details>
                    <details>
                        <summary>The heading looks too large on desktop</summary>
                        <p>
                            RFS caps the value at a range. Check the chosen maximum, the compiled
                            media query, and whether a lower Sass size fits the design.
                        </p>
                    </details>
                    <details>
                        <summary>The title is clipped at a narrow width</summary>
                        <p>
                            Check line wrapping, container width, padding, long unbreakable words,
                            and minimum font-size. RFS helps scale but cannot repair every layout
                            constraint.
                        </p>
                    </details>
                </div>
            </section>

            <section aria-labelledby="practice-rfs" className={styles.practiceSection}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>08 / EXERCISES WITH ANSWERS</p>
                    <h2 id="practice-rfs">Practice responsive type and Sass decisions</h2>
                    <p>
                        Try each question first, then reveal the answer. You can verify the behavior
                        by resizing a local Bootstrap page.
                    </p>
                </div>
                <div className={styles.exerciseGrid}>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 01</span>
                        <h3>What does RFS do to a large heading?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                It generates a fluid font-size calculation that adapts across
                                viewport widths and a media query that caps the font size at a
                                maximum.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 02</span>
                        <h3>Is RFS enabled by default in Bootstrap 5?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                Yes. Bootstrap 5 enables RFS by default for responsive sizing in
                                many built-in typography styles.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 03</span>
                        <h3>Which mixin is the short form for responsive font size?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                Use <code>@include font-size(3rem);</code> in Sass after Bootstrap's
                                mixins are available.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 04</span>
                        <h3>Can a browser run Sass @include syntax directly?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                No. Sass must compile the mixin into CSS during the build. Browsers
                                do not process Sass syntax.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 05</span>
                        <h3>Where must $enable-rfs be set if you want it disabled?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                Set <code>$enable-rfs: false;</code> before importing the Bootstrap
                                Sass files, then recompile the stylesheet.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 06</span>
                        <h3>Name two checks for a responsive heading.</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                Resize from narrow to wide and check that the text neither clips nor
                                grows too large. Also test long content and browser zoom to verify
                                reflow and readability.
                            </p>
                        </details>
                    </article>
                </div>
                <div className={styles.miniProject}>
                    <div>
                        <p>MINI PROJECT</p>
                        <h3>Create a responsive feature heading</h3>
                        <span>
                            Use an RFS mixin for a large heading and adjust its line-height and
                            maximum text width. Compare phone, tablet, and desktop layouts.
                        </span>
                    </div>
                    <details>
                        <summary>Show a solution outline</summary>
                        <p>
                            Import Bootstrap Sass, add <code>@include font-size(3.5rem);</code> to a
                            custom heading class, and set a sensible line-height and max-width.
                            Compile the Sass, inspect the generated calc and media query, then
                            resize the browser and test a longer title at increased zoom.
                        </p>
                    </details>
                </div>
            </section>

            <section aria-labelledby="references" className={styles.referenceSection}>
                <div>
                    <p className={styles.sectionIndex}>KEEP LEARNING</p>
                    <h2 id="references">Official RFS references</h2>
                </div>
                <div className={styles.referenceLinks}>
                    <a
                        href="https://getbootstrap.com/docs/5.3/getting-started/rfs/"
                        rel="noreferrer"
                        target="_blank"
                    >
                        Bootstrap: RFS guide <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                        href="https://getbootstrap.com/docs/5.3/customize/options/"
                        rel="noreferrer"
                        target="_blank"
                    >
                        Bootstrap Sass options <FiExternalLink aria-hidden="true" />
                    </a>
                    <a href="https://github.com/twbs/rfs" rel="noreferrer" target="_blank">
                        RFS project documentation <FiExternalLink aria-hidden="true" />
                    </a>
                </div>
            </section>

            <nav aria-label="Getting started lessons" className={styles.lessonFooter}>
                <NavLink className={styles.previousLink} to="/getting-started/accessibility">
                    <FiArrowLeft aria-hidden="true" />
                    <span>
                        <small>PREVIOUS LESSON</small>Accessibility
                    </span>
                </NavLink>
                <NavLink className={styles.nextLink} to="/getting-started/right-to-left-support">
                    <span>
                        <small>NEXT LESSON</small>Right-to-left support
                    </span>
                    <FiArrowRight aria-hidden="true" />
                </NavLink>
            </nav>
        </div>
    </article>
);

export default ResponsiveFontSizes;
