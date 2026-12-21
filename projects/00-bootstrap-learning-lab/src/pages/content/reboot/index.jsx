import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiLayers,
    FiRefreshCw,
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

const baseMarkup = [
    "<h2>Account settings</h2>",
    "<p>Update your contact details.</p>",
    '<a href="/help">Read the help guide</a>',
    "<ul>",
    "  <li>Email address</li>",
    "  <li>Phone number</li>",
    "</ul>",
].join("\n");

const baseCss = [
    "/* A tiny custom baseline without Bootstrap */",
    "body { margin: 8px; font-family: serif; }",
    "h2 { margin-block-start: 0.83em; }",
    "p { margin-block: 1em; }",
    "ul { padding-inline-start: 40px; }",
    "a { color: blue; text-decoration: underline; }",
].join("\n");

const rebootExample = [
    "<body>",
    '  <main class="container py-4">',
    "    <h2>Account settings</h2>",
    "    <p>Update your contact details.</p>",
    '    <a href="/help">Read the help guide</a>',
    "  </main>",
    "</body>",
].join("\n");

const formExample = [
    "<form>",
    "  <fieldset>",
    "    <legend>Contact details</legend>",
    '    <label for="email">Email address</label>',
    '    <input id="email" type="email">',
    '    <label for="message">Message</label>',
    '    <textarea id="message"></textarea>',
    '    <button type="submit">Save</button>',
    "  </fieldset>",
    "</form>",
].join("\n");

const Reboot = () => (
    <article className={styles.page}>
        <div className={styles.content}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">Home</NavLink>
                <span aria-hidden="true">/</span>
                <NavLink to="/content">Content</NavLink>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Reboot</span>
            </nav>

            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>
                        <FiRefreshCw aria-hidden="true" /> CONTENT / 01
                    </p>
                    <h1>Give every page a consistent starting point.</h1>
                    <p className={styles.heroText}>
                        Bootstrap Reboot adjusts common HTML elements so pages begin with a more
                        predictable baseline. It handles details such as box sizing, body
                        typography, heading spacing, forms, and tables.
                    </p>
                    <div className={styles.heroActions}>
                        <a href="#reboot-basics" className={styles.primaryAction}>
                            Explore the baseline <FiArrowDown aria-hidden="true" />
                        </a>
                        <a
                            href="https://getbootstrap.com/docs/5.3/content/reboot/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Official documentation <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div
                    className={styles.heroVisual}
                    aria-label="Reboot normalizes the starting styles of HTML elements"
                >
                    <div className={styles.visualTop}>
                        <span>BEFORE REBOOT</span>
                        <FiArrowRight aria-hidden="true" />
                        <span>BOOTSTRAP BASELINE</span>
                    </div>
                    <div className={styles.elementList}>
                        <div>
                            <b>h1 - h6</b>
                            <span>consistent heading rhythm</span>
                        </div>
                        <div>
                            <b>p, ul, ol</b>
                            <span>normalized block spacing</span>
                        </div>
                        <div>
                            <b>form controls</b>
                            <span>inherited typography</span>
                        </div>
                    </div>
                    <p>
                        <FiCheck aria-hidden="true" /> A calmer baseline before component styles.
                    </p>
                </div>
            </header>

            <section className={styles.introSection} id="reboot-basics">
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>WHAT REBOOT DOES</p>
                    <h2>It tunes the browser defaults that every page starts with.</h2>
                </div>
                <div className={styles.introCopy}>
                    <p>
                        Browsers provide default styles for headings, paragraphs, lists, forms, and
                        many other elements. Those defaults can differ slightly between browsers.
                        Reboot, Bootstrap's element-focused stylesheet, creates a more consistent
                        foundation.
                    </p>
                    <p>
                        Reboot is not a complete design system and it does not make every element
                        look like a Bootstrap component. It establishes basic behavior first.
                        Classes such as <code>.btn</code> and <code>.table</code>
                        add their component designs on top.
                    </p>
                </div>
                <div className={styles.baselineSteps}>
                    <span>
                        <b>01</b>
                        <small>Normalize browser differences</small>
                    </span>
                    <FiArrowRight aria-hidden="true" />
                    <span>
                        <b>02</b>
                        <small>Set useful element defaults</small>
                    </span>
                    <FiArrowRight aria-hidden="true" />
                    <span>
                        <b>03</b>
                        <small>Build components with classes</small>
                    </span>
                </div>
            </section>

            <section className={styles.approachSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>THE APPROACH</p>
                        <h2>Start with the element, then add a class when the design needs it.</h2>
                    </div>
                    <p>
                        Reboot styles ordinary HTML elements. Bootstrap's component styles are
                        layered on later with reusable classes.
                    </p>
                </div>
                <div className={styles.approachGrid}>
                    <CodeBlock label="Plain semantic HTML">{baseMarkup}</CodeBlock>
                    <div className={styles.approachNotes}>
                        <span className={styles.noteLabel}>WHAT CHANGES?</span>
                        <p>
                            <b>The HTML stays semantic.</b> A heading is still a heading and a list
                            is still a list.
                        </p>
                        <p>
                            <b>The baseline becomes predictable.</b> Reboot adjusts the browser's
                            default margins, fonts, and other element rules.
                        </p>
                        <p>
                            <b>Components remain opt-in.</b> Add component classes only where their
                            appearance is needed.
                        </p>
                    </div>
                </div>
                <CodeBlock label="A small custom baseline grows quickly">{baseCss}</CodeBlock>
                <div className={styles.nextCodeBlock}>
                    <CodeBlock label="Keep the HTML and add layout classes">
                        {rebootExample}
                    </CodeBlock>
                </div>
            </section>

            <section className={styles.boxSection}>
                <div className={styles.boxCopy}>
                    <p className={styles.eyebrow}>PAGE DEFAULTS</p>
                    <h2>Box sizing includes padding and borders in the declared width.</h2>
                    <p>
                        Reboot applies <code>box-sizing: border-box</code> to every element,
                        including pseudo-elements. A box set to <code>width: 200px</code> stays 200
                        pixels wide after padding and borders are added. The content area becomes
                        smaller to make room inside that width.
                    </p>
                    <div className={styles.boxCallout}>
                        <FiCheck aria-hidden="true" />
                        <span>Width you declare = content + padding + border</span>
                    </div>
                </div>
                <div className={styles.boxVisual}>
                    <span className={styles.visualLabel}>DECLARED WIDTH: 220 PX</span>
                    <div className={styles.outerBox}>
                        <span>border</span>
                        <div>
                            <b>content area</b>
                            <small>padding sits inside the box</small>
                        </div>
                    </div>
                    <div className={styles.boxLegend}>
                        <i /> Fixed outside width <i /> Padding and border included
                    </div>
                </div>
            </section>

            <section className={styles.typeSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>TYPE AND TEXT ELEMENTS</p>
                        <h2>Headings, paragraphs, links, and code get sensible defaults.</h2>
                    </div>
                    <p>
                        Reboot keeps the styling restrained so you can still create the visual
                        hierarchy your page needs.
                    </p>
                </div>
                <div className={styles.typeGrid}>
                    <div className={styles.typePreview}>
                        <span className={styles.previewLabel}>REBOOTED ELEMENTS</span>
                        <h3>Readable page heading</h3>
                        <p>
                            A paragraph begins with consistent spacing and inherits the page's text
                            settings.
                        </p>
                        <p>
                            Visit the{" "}
                            <a
                                href="https://getbootstrap.com/docs/5.3/content/typography/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                typography guide
                            </a>{" "}
                            to learn about text classes.
                        </p>
                        <div>
                            <code>const status = "ready";</code>
                            <kbd>Ctrl</kbd> + <kbd>S</kbd>
                        </div>
                        <hr />
                        <small>Horizontal rules inherit color and use a subtle border.</small>
                    </div>
                    <div className={styles.typeFacts}>
                        <article>
                            <b>System font stack</b>
                            <p>
                                Uses fonts native to common operating systems for familiar
                                rendering.
                            </p>
                        </article>
                        <article>
                            <b>One-direction spacing</b>
                            <p>
                                Block elements use bottom margins, avoiding confusing vertical
                                margin collapse from top margins.
                            </p>
                        </article>
                        <article>
                            <b>Inherited text settings</b>
                            <p>
                                Form controls and other text elements can share the surrounding line
                                height and font choices.
                            </p>
                        </article>
                        <article>
                            <b>Semantic elements matter</b>
                            <p>
                                Use headings, links, code, keyboard input, and sample output for
                                their intended meaning.
                            </p>
                        </article>
                    </div>
                </div>
                <CodeBlock label="Inline code, keyboard input, and sample output">
                    {[
                        "<p>Run <code>npm run build</code> to make a production bundle.</p>",
                        "<p>Press <kbd>Ctrl</kbd> + <kbd>S</kbd> to save the file.</p>",
                        "<p>Terminal output: <samp>Build completed</samp></p>",
                    ].join("\n")}
                </CodeBlock>
            </section>

            <section className={styles.listTableSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>LISTS AND TABLES</p>
                        <h2>Content structure stays useful without browser-default surprises.</h2>
                    </div>
                    <p>
                        Reboot resets some spacing and alignment. Add component classes when you
                        want a designed presentation.
                    </p>
                </div>
                <div className={styles.listTableGrid}>
                    <div className={styles.listPreview}>
                        <span className={styles.previewLabel}>A SIMPLE TASK LIST</span>
                        <ul>
                            <li>Choose a page title</li>
                            <li>Write the page content</li>
                            <li>
                                Check the semantic structure
                                <ul>
                                    <li>Use headings in order</li>
                                    <li>Give images useful alternative text</li>
                                </ul>
                            </li>
                        </ul>
                        <p>
                            Lists have normalized spacing and nested lists sit neatly within their
                            parent.
                        </p>
                    </div>
                    <div className={styles.tablePreview}>
                        <span className={styles.previewLabel}>WITHOUT A TABLE COMPONENT</span>
                        <table>
                            <caption>Example delivery states</caption>
                            <thead>
                                <tr>
                                    <th scope="col">Item</th>
                                    <th scope="col">State</th>
                                    <th scope="col">Count</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Draft</td>
                                    <td>Editing</td>
                                    <td>3</td>
                                </tr>
                                <tr>
                                    <td>Guide</td>
                                    <td>Ready</td>
                                    <td>8</td>
                                </tr>
                            </tbody>
                        </table>
                        <p>
                            Use <code>.table</code> when you want Bootstrap's padded table styling.
                        </p>
                    </div>
                </div>
            </section>

            <section className={styles.formsSection}>
                <div className={styles.formCopy}>
                    <p className={styles.eyebrow}>FORM ELEMENTS</p>
                    <h2>Reboot makes form controls inherit the page's text rhythm.</h2>
                    <p>
                        Labels can receive margins, fieldsets work as simple wrappers, and textareas
                        resize vertically by default. Reboot provides a baseline; Bootstrap's{" "}
                        <code>.form-control</code>, <code>.form-select</code>, and related classes
                        create the familiar component appearance.
                    </p>
                    <div className={styles.formTips}>
                        <span>
                            <FiCheck aria-hidden="true" /> Connect each label with its control.
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Keep the native input type meaningful.
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Add Bootstrap form classes for polished
                            controls.
                        </span>
                    </div>
                </div>
                <CodeBlock label="Semantic form structure">{formExample}</CodeBlock>
            </section>

            <section className={styles.miscSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>MORE ELEMENTS REBOOT TOUCHES</p>
                        <h2>Small defaults help semantic content feel consistent.</h2>
                    </div>
                    <p>
                        These adjustments do not replace good HTML. They make the common elements
                        easier to use as a stable starting point.
                    </p>
                </div>
                <div className={styles.miscGrid}>
                    <article>
                        <span>address</span>
                        <address>
                            Example Studio
                            <br />
                            42 Learning Lane
                            <br />
                            Bengaluru, India
                        </address>
                        <p>Contact information is not italicized by default.</p>
                    </article>
                    <article>
                        <span>blockquote</span>
                        <blockquote>
                            Good foundations make the next design decision easier.
                        </blockquote>
                        <p>Quote spacing is normalized to match the rest of the page.</p>
                    </article>
                    <article>
                        <span>abbr and summary</span>
                        <p>
                            <abbr title="HyperText Markup Language">HTML</abbr> uses a semantic
                            abbreviation.
                        </p>
                        <details>
                            <summary>Show a small detail</summary>
                            <p>The summary indicates that this disclosure can be opened.</p>
                        </details>
                    </article>
                    <article>
                        <span>hidden attribute</span>
                        <p>The hidden attribute keeps content out of the rendered layout.</p>
                        <code>&lt;p hidden&gt;Not shown&lt;/p&gt;</code>
                        <p>
                            Use it for content that should currently be hidden, not just visually
                            transparent.
                        </p>
                    </article>
                </div>
            </section>

            <section className={styles.layerSection}>
                <div className={styles.layerHeading}>
                    <p className={styles.eyebrow}>BASELINE THEN COMPONENT</p>
                    <h2>Reboot is the floor, not the finished room.</h2>
                    <p>
                        Start with semantic HTML. Let Reboot set common defaults, then add the
                        Bootstrap component class for the visual pattern you need.
                    </p>
                </div>
                <div className={styles.layerDiagram}>
                    <div>
                        <span>HTML element</span>
                        <b>button</b>
                    </div>
                    <FiArrowDown aria-hidden="true" />
                    <div>
                        <span>Reboot baseline</span>
                        <b>consistent font and cursor behavior</b>
                    </div>
                    <FiArrowDown aria-hidden="true" />
                    <div className={styles.componentLayer}>
                        <span>Component class</span>
                        <b>.btn .btn-primary</b>
                    </div>
                    <FiArrowDown aria-hidden="true" />
                    <button type="button" className={styles.sampleButton}>
                        Save changes
                    </button>
                </div>
            </section>

            <section className={styles.practiceSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>PRACTICE AND CHECK YOURSELF</p>
                        <h2>Exercises with worked answers</h2>
                    </div>
                    <span className={styles.exerciseCount}>08 EXERCISES</span>
                </div>
                <div className={styles.exerciseList}>
                    <details>
                        <summary>
                            <span>01</span> What is Bootstrap Reboot for?
                        </summary>
                        <p>
                            <b>Answer:</b> It applies element-focused CSS defaults that give common
                            HTML elements a consistent baseline across browsers.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>02</span> Does Reboot make a plain button look like a Bootstrap
                            button?
                        </summary>
                        <p>
                            <b>Answer:</b> No. Reboot sets a baseline. Add a component class such as{" "}
                            <code>.btn</code> to apply Bootstrap button styling.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>03</span> What does global border-box sizing change?
                        </summary>
                        <p>
                            <b>Answer:</b> The declared width includes the content, padding, and
                            border. Adding padding does not make the outside box wider than that
                            declared width.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>04</span> Why does Bootstrap use a system font stack?
                        </summary>
                        <p>
                            <b>Answer:</b> It uses fonts already familiar and well-rendered on the
                            current device, with a sequence of platform-specific fallbacks.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>05</span> What spacing direction does Reboot prefer for block
                            elements?
                        </summary>
                        <p>
                            <b>Answer:</b> It primarily uses bottom margins. Avoiding top margins
                            reduces unexpected vertical margin collapsing.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>06</span> Which HTML element should contain a table's short
                            description?
                        </summary>
                        <p>
                            <b>Answer:</b> Use <code>&lt;caption&gt;</code> as the table's caption
                            so assistive technology users can understand what the table contains.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>07</span> Which Bootstrap classes can style a text input as a
                            component?
                        </summary>
                        <p>
                            <b>Answer:</b> Use <code>.form-control</code> on supported text inputs
                            and textareas. Reboot alone supplies the base element behavior.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>08</span> What does the HTML hidden attribute do in Bootstrap?
                        </summary>
                        <p>
                            <b>Answer:</b> Reboot ensures an element with <code>hidden</code> stays
                            at <code>display: none</code>, even if another display rule might
                            otherwise override it.
                        </p>
                    </details>
                </div>
            </section>

            <section className={styles.challengeSection}>
                <div className={styles.challengeHeader}>
                    <div>
                        <p className={styles.eyebrow}>MINI CHALLENGE</p>
                        <h2>Build a readable settings panel.</h2>
                        <p>
                            Use semantic heading, paragraph, list, and form elements. Rely on Reboot
                            for the baseline, then add a Bootstrap container and form classes.
                        </p>
                    </div>
                    <div className={styles.challengeIcon}>
                        <FiLayers aria-hidden="true" />
                    </div>
                </div>
                <CodeBlock label="One possible answer">
                    {[
                        '<main class="container py-4">',
                        "  <h1>Notification settings</h1>",
                        "  <p>Choose which updates you want to receive.</p>",
                        "  <ul><li>Product news</li><li>Account alerts</li></ul>",
                        "  <form>",
                        '    <label for="email" class="form-label">Email</label>',
                        '    <input id="email" type="email" class="form-control">',
                        '    <button class="btn btn-primary mt-3">Save settings</button>',
                        "  </form>",
                        "</main>",
                    ].join("\n")}
                </CodeBlock>
                <p className={styles.challengeNote}>
                    <FiCheck aria-hidden="true" /> The HTML explains the content; Bootstrap classes
                    control the layout and component presentation.
                </p>
            </section>

            <section className={styles.referenceSection}>
                <div>
                    <p className={styles.eyebrow}>KEEP LEARNING</p>
                    <h2>Official Bootstrap references</h2>
                    <p>
                        Explore the element baseline and the related Bootstrap systems that build on
                        it.
                    </p>
                </div>
                <div className={styles.referenceLinks}>
                    <a
                        href="https://getbootstrap.com/docs/5.3/content/reboot/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Reboot <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                        href="https://getbootstrap.com/docs/5.3/content/typography/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Typography <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                        href="https://getbootstrap.com/docs/5.3/forms/overview/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Forms overview <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                        href="https://getbootstrap.com/docs/5.3/customize/css-variables/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        CSS variables <FiExternalLink aria-hidden="true" />
                    </a>
                </div>
            </section>

            <nav className={styles.pageNavigation} aria-label="Lesson navigation">
                <NavLink to="/layout/layout-utilities" className={styles.previousLink}>
                    <span>PREVIOUS TOPIC</span>
                    <b>
                        <FiArrowRight aria-hidden="true" /> Layout utilities
                    </b>
                </NavLink>
                <NavLink to="/content/typography" className={styles.nextLink}>
                    <span>NEXT TOPIC</span>
                    <b>
                        Typography <FiArrowRight aria-hidden="true" />
                    </b>
                </NavLink>
            </nav>
        </div>
    </article>
);

export default Reboot;
