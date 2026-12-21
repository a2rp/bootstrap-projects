import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiGlobe,
    FiLayers,
    FiLayout,
    FiMessageCircle,
    FiShield,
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

const htmlExample = `<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="stylesheet" href="/css/bootstrap.rtl.min.css">
    <title>مرحبًا بالعالم!</title>
  </head>
  <body>
    <main class="container py-5">
      <h1>مرحبًا بالعالم!</h1>
      <p>هذه صفحة تدعم اتجاه الكتابة من اليمين إلى اليسار.</p>
      <button class="btn btn-primary" type="button">ابدأ الآن</button>
    </main>
  </body>
</html>`;

const installRtlCss = `npm install -D rtlcss

# Convert compiled Bootstrap CSS to its RTL counterpart.
npx rtlcss ./dist/bootstrap.css ./dist/bootstrap.rtl.css`;

const directionUtilities = `<div class="ms-3 ps-2 border-start">
  Content with spacing at the inline start
</div>

<div class="text-start">Aligned to the start of the writing direction</div>
<div class="text-end">Aligned to the end of the writing direction</div>`;

const logicalCss = `.card-note {
  margin-inline-start: 1rem;
  padding-inline: 1.25rem;
  border-inline-start: 0.25rem solid #197278;
  text-align: start;
}

/* Keep a phone number in its natural left-to-right order. */
.phone-number {
  direction: ltr;
  unicode-bidi: isolate;
}`;

const mixedContent = `<article dir="rtl" lang="ar">
  <h2>حالة الطلب</h2>
  <p>
    رقم الطلب:
    <bdi>ORD-2048</bdi>
  </p>
  <p>
    للمساعدة راسلنا على
    <bdi dir="ltr">help@example.com</bdi>
  </p>
</article>`;

const RightToLeftSupport = () => (
    <article className={styles.page}>
        <div className={styles.content}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">Home</NavLink>
                <span aria-hidden="true">/</span>
                <NavLink to="/getting-started">Getting started</NavLink>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Right-to-left support</span>
            </nav>

            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>
                        <FiGlobe aria-hidden="true" /> GETTING STARTED / 12
                    </p>
                    <h1>Build layouts that flow in both directions.</h1>
                    <p className={styles.heroText}>
                        A right-to-left page needs more than mirrored text. Set the document
                        language and direction, load Bootstrap's RTL stylesheet, use start/end
                        utilities, and test mixed-language content and components in context.
                    </p>
                    <div className={styles.heroActions}>
                        <a className={styles.primaryButton} href="#rtl-basics">
                            Start with direction <FiArrowDown aria-hidden="true" />
                        </a>
                        <a
                            className={styles.textLink}
                            href="https://getbootstrap.com/docs/5.3/getting-started/rtl/"
                            rel="noreferrer"
                            target="_blank"
                        >
                            Official RTL guide <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div
                    aria-label="The writing direction changes how content begins and ends"
                    className={styles.heroVisual}
                >
                    <div className={styles.visualTopline}>
                        <span>WRITING DIRECTION</span>
                        <span>LAYOUT FOLLOWS</span>
                    </div>
                    <div className={styles.directionFlow}>
                        <div className={styles.directionCard}>
                            <span>LEFT TO RIGHT</span>
                            <div className={styles.ltrLine}>
                                <i />
                                <FiArrowRight aria-hidden="true" />
                                <i />
                            </div>
                            <strong>Start → End</strong>
                        </div>
                        <div className={styles.directionCard}>
                            <span>RIGHT TO LEFT</span>
                            <div className={styles.rtlLine}>
                                <i />
                                <FiArrowLeft aria-hidden="true" />
                                <i />
                            </div>
                            <strong>البداية ← النهاية</strong>
                        </div>
                    </div>
                    <div className={styles.visualFooter}>
                        <FiLayers aria-hidden="true" /> direction-aware classes and styles
                    </div>
                </div>
            </header>

            <div className={styles.quickFacts}>
                <div>
                    <FiGlobe aria-hidden="true" />
                    <span>
                        <strong>Set direction</strong> Use the document's dir attribute
                    </span>
                </div>
                <div>
                    <FiLayout aria-hidden="true" />
                    <span>
                        <strong>Load RTL CSS</strong> Use Bootstrap's RTL stylesheet
                    </span>
                </div>
                <div>
                    <FiMessageCircle aria-hidden="true" />
                    <span>
                        <strong>Test mixed text</strong> Isolate emails, numbers, and code
                    </span>
                </div>
            </div>

            <section aria-labelledby="rtl-basics" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>01 / THE FOUNDATION</p>
                    <h2 id="rtl-basics">Direction changes the meaning of start and end</h2>
                    <p>
                        English usually flows left to right. Arabic and Hebrew flow right to left.
                        The beginning of a line is therefore not always the physical left edge. When
                        you design for RTL, set the writing direction so the browser can place
                        inline content, text alignment, and direction-aware layout correctly. A
                        proper RTL implementation also needs the right language metadata and styles.
                    </p>
                </div>
                <div className={styles.conceptGrid}>
                    <article>
                        <span>
                            <FiGlobe aria-hidden="true" />
                        </span>
                        <h3>Language</h3>
                        <p>
                            The <code>lang</code> attribute identifies the human language for
                            pronunciation and language-aware tools.
                        </p>
                    </article>
                    <article>
                        <span>
                            <FiArrowLeft aria-hidden="true" />
                        </span>
                        <h3>Direction</h3>
                        <p>
                            The <code>dir</code> attribute tells the browser how inline text flows
                            and where its start and end edges are.
                        </p>
                    </article>
                    <article>
                        <span>
                            <FiLayers aria-hidden="true" />
                        </span>
                        <h3>RTL styles</h3>
                        <p>
                            Bootstrap's RTL CSS flips framework rules that need directional changes,
                            including utilities and components.
                        </p>
                    </article>
                </div>
                <aside className={styles.noteCard}>
                    <FiShield aria-hidden="true" />
                    <p>
                        <strong>Bootstrap 5.3 labels RTL support as experimental.</strong> Check
                        current framework documentation and test the actual pages and components
                        your project uses.
                    </p>
                </aside>
            </section>

            <section aria-labelledby="html-attributes" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>02 / REQUIRED HTML</p>
                    <h2 id="html-attributes">Set both lang and dir on the document</h2>
                    <p>
                        For a page primarily written in Arabic, set <code>lang="ar"</code> and
                        <code> dir="rtl"</code> on the root <code>html</code> element. Choose the
                        correct language tag for the content. The direction attribute controls
                        layout flow; it does not translate your text. A correct language tag also
                        helps screen readers select pronunciation rules.
                    </p>
                </div>
                <CodeBlock label="RTL starter page">{htmlExample}</CodeBlock>
                <div className={styles.attributeGrid}>
                    <article>
                        <span>LANGUAGE</span>
                        <code>lang="ar"</code>
                        <p>Use the language tag matching the page's main content.</p>
                    </article>
                    <article>
                        <span>DIRECTION</span>
                        <code>dir="rtl"</code>
                        <p>Sets right-to-left inline flow for the document.</p>
                    </article>
                    <article>
                        <span>STYLESHEET</span>
                        <code>bootstrap.rtl.min.css</code>
                        <p>Loads Bootstrap's precompiled RTL styles.</p>
                    </article>
                </div>
            </section>

            <section aria-labelledby="rtl-css" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>03 / LOAD BOOTSTRAP RTL</p>
                    <h2 id="rtl-css">Use the RTL build of Bootstrap CSS</h2>
                    <p>
                        Setting <code>dir="rtl"</code> does not rewrite physical left/right
                        declarations inside a stylesheet. Load Bootstrap's compiled RTL CSS instead
                        of its standard LTR CSS. Bootstrap publishes an RTL stylesheet alongside its
                        normal distribution. Keep the Bootstrap JavaScript bundle unchanged unless a
                        component's own documentation says otherwise.
                    </p>
                </div>
                <div className={styles.cssChoiceGrid}>
                    <article className={styles.ltrChoice}>
                        <span>LEFT-TO-RIGHT</span>
                        <h3>Standard build</h3>
                        <code>bootstrap.min.css</code>
                        <p>Use when the page's primary direction is LTR.</p>
                    </article>
                    <article className={styles.rtlChoice}>
                        <span>RIGHT-TO-LEFT</span>
                        <h3>RTL build</h3>
                        <code>bootstrap.rtl.min.css</code>
                        <p>Use with an RTL document and the matching language metadata.</p>
                    </article>
                </div>
                <aside className={styles.tipCard}>
                    <FiCheck aria-hidden="true" />
                    <p>
                        <strong>Do not load both full stylesheets without a plan.</strong> LTR and
                        RTL rules can conflict and increase the payload. Choose the appropriate
                        build for the page, or set up a deliberate dual-direction strategy.
                    </p>
                </aside>
            </section>

            <section aria-labelledby="build-rtl" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>04 / BUILD FROM SOURCE</p>
                    <h2 id="build-rtl">Create an RTL stylesheet from customized CSS</h2>
                    <p>
                        If you customize Bootstrap from Sass, first compile your customized LTR CSS,
                        then run RTLCSS over the compiled file to create its RTL counterpart. This
                        is the direction-flipping tool used by Bootstrap's RTL approach. Keep both
                        outputs separate and name them clearly so a page loads the correct version.
                    </p>
                </div>
                <div className={styles.buildLayout}>
                    <CodeBlock label="Install and convert">{installRtlCss}</CodeBlock>
                    <div className={styles.buildSteps}>
                        <article>
                            <span>01</span>
                            <h3>Compile Sass</h3>
                            <p>Build the normal Bootstrap CSS with your theme customizations.</p>
                        </article>
                        <article>
                            <span>02</span>
                            <h3>Run RTLCSS</h3>
                            <p>Process that compiled CSS to flip directional declarations.</p>
                        </article>
                        <article>
                            <span>03</span>
                            <h3>Test both files</h3>
                            <p>
                                Load the LTR build on an LTR page and the RTL build on an RTL page.
                            </p>
                        </article>
                    </div>
                </div>
                <aside className={styles.noteCard}>
                    <FiCheck aria-hidden="true" />
                    <p>
                        <strong>RTLCSS processes compiled CSS.</strong> It does not replace Sass.
                        Your sequence is Sass compilation first, direction transformation second.
                    </p>
                </aside>
            </section>

            <section aria-labelledby="logical-utilities" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>05 / START AND END UTILITIES</p>
                    <h2 id="logical-utilities">
                        Prefer logical start/end utilities over left/right
                    </h2>
                    <p>
                        Bootstrap uses logical utility names for direction-aware spacing. For
                        example, <code>ms-3</code> means margin at the inline start, and
                        <code> me-3</code> means margin at the inline end. In RTL, start maps to the
                        right side; in LTR, it maps to the left. Prefer <code>text-start</code>,
                        <code> text-end</code>, <code>float-start</code>, and <code>float-end</code>
                        when that is the intended meaning.
                    </p>
                </div>
                <div className={styles.codeGrid}>
                    <CodeBlock label="Bootstrap logical utilities">{directionUtilities}</CodeBlock>
                    <CodeBlock label="CSS logical properties">{logicalCss}</CodeBlock>
                </div>
                <div className={styles.mappingTable}>
                    <div className={styles.mappingHeader}>
                        <span>INTENT</span>
                        <span>BOOTSTRAP CLASS</span>
                        <span>RTL BEHAVIOR</span>
                    </div>
                    <div>
                        <span>Inline-start margin</span>
                        <code>ms-3</code>
                        <span>Margin on the right side</span>
                    </div>
                    <div>
                        <span>Inline-end padding</span>
                        <code>pe-2</code>
                        <span>Padding on the left side</span>
                    </div>
                    <div>
                        <span>Align text to start</span>
                        <code>text-start</code>
                        <span>Text aligns right</span>
                    </div>
                </div>
            </section>

            <section aria-labelledby="mixed-directions" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>06 / MIXED-DIRECTION CONTENT</p>
                    <h2 id="mixed-directions">
                        Keep emails, IDs, URLs, and code readable inside RTL text
                    </h2>
                    <p>
                        A right-to-left sentence may contain left-to-right values such as a web
                        address, product code, or phone number. Use <code>dir="ltr"</code> for a
                        known LTR fragment, and consider the bidirectional isolation element
                        <code> bdi</code> when a value is inserted dynamically and its direction is
                        not known in advance. For a standalone unknown-direction block, use
                        <code> dir="auto"</code> where appropriate.
                    </p>
                </div>
                <div className={styles.mixedLayout}>
                    <CodeBlock label="Arabic text with isolated values">{mixedContent}</CodeBlock>
                    <div className={styles.mixedNotes}>
                        <article>
                            <span>DIR=LTR</span>
                            <p>
                                Use when you know that a fragment such as a URL or phone number
                                reads left to right.
                            </p>
                        </article>
                        <article>
                            <span>BDI</span>
                            <p>
                                Isolate inserted text whose direction may differ from its
                                surrounding sentence.
                            </p>
                        </article>
                        <article>
                            <span>DIR=AUTO</span>
                            <p>
                                Let the browser determine a paragraph's direction from its content
                                when that suits the use case.
                            </p>
                        </article>
                    </div>
                </div>
            </section>

            <section aria-labelledby="custom-css" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>07 / WRITE DIRECTION-AWARE CSS</p>
                    <h2 id="custom-css">Use logical CSS properties for your own styles</h2>
                    <p>
                        Physical CSS such as <code>margin-left</code> describes one side of the
                        screen. Logical CSS such as <code>margin-inline-start</code> describes the
                        start side of the writing direction. Logical properties reduce manual
                        overrides when the same component supports LTR and RTL. Continue using
                        physical coordinates when the design truly refers to a fixed visual side,
                        such as a shadow direction or an icon that always points east.
                    </p>
                </div>
                <div className={styles.logicalPairs}>
                    <div>
                        <span>PHYSICAL</span>
                        <code>margin-left</code>
                        <FiArrowRight aria-hidden="true" />
                        <span>LOGICAL</span>
                        <code>margin-inline-start</code>
                    </div>
                    <div>
                        <span>PHYSICAL</span>
                        <code>padding-right</code>
                        <FiArrowLeft aria-hidden="true" />
                        <span>LOGICAL</span>
                        <code>padding-inline-end</code>
                    </div>
                    <div>
                        <span>PHYSICAL</span>
                        <code>border-left</code>
                        <FiArrowRight aria-hidden="true" />
                        <span>LOGICAL</span>
                        <code>border-inline-start</code>
                    </div>
                </div>
                <aside className={styles.tipCard}>
                    <FiCheck aria-hidden="true" />
                    <p>
                        <strong>Think in flow, not compass directions.</strong> Ask whether a style
                        belongs at the start or end of text flow. Use logical properties for that
                        intent so the browser can map it to each writing direction.
                    </p>
                </aside>
            </section>

            <section aria-labelledby="rtl-checks" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>08 / REVIEW COMPONENTS</p>
                    <h2 id="rtl-checks">
                        Check icons, forms, navigation, and punctuation visually
                    </h2>
                    <p>
                        The RTL stylesheet handles many Bootstrap directional changes, but a full
                        page also contains app-specific design decisions. Check breadcrumbs,
                        pagination, input groups, validation messages, dropdown alignment, close
                        icons, arrows, and any custom layout. Some icons represent physical
                        directions and may need to flip; others, such as a brand mark or clock hand,
                        should not. Test the components you actually use.
                    </p>
                </div>
                <div className={styles.checkGrid}>
                    <article>
                        <span>LAYOUT</span>
                        <h3>Start and end edges</h3>
                        <p>
                            Verify navigation order, card accents, spacing, breadcrumbs, and
                            pagination positions.
                        </p>
                    </article>
                    <article>
                        <span>TEXT</span>
                        <h3>Language and punctuation</h3>
                        <p>
                            Check Arabic or Hebrew text, Latin fragments, numbers, dates, and
                            punctuation combinations.
                        </p>
                    </article>
                    <article>
                        <span>CONTROLS</span>
                        <h3>Forms and icons</h3>
                        <p>
                            Inspect input groups, validation icons, close controls, chevrons, and
                            directional arrows.
                        </p>
                    </article>
                </div>
                <div className={styles.troubleshooting}>
                    <h3>Quick troubleshooting</h3>
                    <details>
                        <summary>Text is RTL but the layout still looks LTR</summary>
                        <p>
                            Confirm the root HTML has the correct <code>dir</code> and{" "}
                            <code>lang</code>, and verify that the page loads the RTL Bootstrap
                            stylesheet rather than the standard LTR file.
                        </p>
                    </details>
                    <details>
                        <summary>Spacing utilities do not flip</summary>
                        <p>
                            Use logical utilities such as <code>ms-*</code> and <code>me-*</code>.
                            Older left/right utility names may not be the right choice for
                            direction-aware spacing.
                        </p>
                    </details>
                    <details>
                        <summary>A URL looks scrambled inside a sentence</summary>
                        <p>
                            Isolate the URL with <code>&lt;bdi dir="ltr"&gt;</code> or another
                            appropriate direction boundary so bidirectional punctuation does not
                            reorder it unexpectedly.
                        </p>
                    </details>
                    <details>
                        <summary>Both LTR and RTL content appear on one screen</summary>
                        <p>
                            Set direction and language on the appropriate containers. For a complete
                            dual-direction stylesheet, follow Bootstrap's documented RTLCSS or
                            PostCSS RTLCSS workflow and test the bundle size.
                        </p>
                    </details>
                </div>
            </section>

            <section aria-labelledby="practice-rtl" className={styles.practiceSection}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>09 / EXERCISES WITH ANSWERS</p>
                    <h2 id="practice-rtl">Practice direction-aware Bootstrap development</h2>
                    <p>
                        Try each prompt before opening the explanation, then check the same ideas in
                        a test page with Arabic or Hebrew content.
                    </p>
                </div>
                <div className={styles.exerciseGrid}>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 01</span>
                        <h3>Which two attributes should the root html element include?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                Use an appropriate <code>lang</code> value for the page and{" "}
                                <code>dir="rtl"</code> to set right-to-left flow, such as{" "}
                                <code>&lt;html lang="ar" dir="rtl"&gt;</code>.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 02</span>
                        <h3>Does dir=rtl automatically flip Bootstrap's physical CSS rules?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                No. Load Bootstrap's RTL stylesheet or create one by compiling
                                customized CSS and processing it with RTLCSS.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 03</span>
                        <h3>Which class places a margin at the inline start?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                <code>ms-3</code> applies spacing at inline start. It maps to the
                                left in LTR and the right in RTL.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 04</span>
                        <h3>How should a dynamic email be isolated in Arabic text?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                Use a bidirectional isolation element such as{" "}
                                <code>&lt;bdi dir="ltr"&gt;email@example.com&lt;/bdi&gt;</code> when
                                the email is known to be left-to-right.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 05</span>
                        <h3>What is the correct order when building custom RTL CSS?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                Compile customized Sass to regular CSS first, then process that CSS
                                with RTLCSS to produce the RTL output.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 06</span>
                        <h3>Should every arrow icon be mirrored in an RTL interface?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                No. Flip icons that communicate text-flow navigation, such as
                                previous/next, when needed. Keep icons for fixed physical directions
                                or brand marks unchanged.
                            </p>
                        </details>
                    </article>
                </div>
                <div className={styles.miniProject}>
                    <div>
                        <p>MINI PROJECT</p>
                        <h3>Make an RTL order summary</h3>
                        <span>
                            Create an Arabic order summary with a price, an order ID, an email
                            address, a status badge, and a previous/next navigation control.
                        </span>
                    </div>
                    <details>
                        <summary>Show a solution checklist</summary>
                        <p>
                            Set <code>lang="ar"</code> and <code>dir="rtl"</code> on the document
                            and load Bootstrap RTL CSS. Use <code>ms-*</code> and <code>me-*</code>{" "}
                            for spacing. Put the order ID and email in <code>&lt;bdi&gt;</code>{" "}
                            elements, keep labels descriptive, and check that navigation arrows
                            match their meaning. Resize the page and inspect it with both Arabic and
                            Latin values.
                        </p>
                    </details>
                </div>
            </section>

            <section aria-labelledby="references" className={styles.referenceSection}>
                <div>
                    <p className={styles.sectionIndex}>KEEP LEARNING</p>
                    <h2 id="references">RTL guides and references</h2>
                </div>
                <div className={styles.referenceLinks}>
                    <a
                        href="https://getbootstrap.com/docs/5.3/getting-started/rtl/"
                        rel="noreferrer"
                        target="_blank"
                    >
                        Bootstrap RTL guide <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                        href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties_and_values"
                        rel="noreferrer"
                        target="_blank"
                    >
                        MDN: CSS logical properties <FiExternalLink aria-hidden="true" />
                    </a>
                    <a href="https://rtlcss.com/" rel="noreferrer" target="_blank">
                        RTLCSS documentation <FiExternalLink aria-hidden="true" />
                    </a>
                </div>
            </section>

            <nav aria-label="Getting started lessons" className={styles.lessonFooter}>
                <NavLink
                    className={styles.previousLink}
                    to="/getting-started/responsive-font-sizes"
                >
                    <FiArrowLeft aria-hidden="true" />
                    <span>
                        <small>PREVIOUS LESSON</small>Responsive font sizes
                    </span>
                </NavLink>
                <NavLink className={styles.nextLink} to="/getting-started/contribute">
                    <span>
                        <small>NEXT LESSON</small>Contribute
                    </span>
                    <FiArrowRight aria-hidden="true" />
                </NavLink>
            </nav>
        </div>
    </article>
);

export default RightToLeftSupport;
