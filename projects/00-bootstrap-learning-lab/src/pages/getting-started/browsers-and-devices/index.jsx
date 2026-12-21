import {
    FiAlertTriangle,
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiEye,
    FiMonitor,
    FiShield,
    FiSmartphone,
    FiTablet,
    FiTarget,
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

const viewportExample = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Responsive Bootstrap page</title>
  </head>
  <body>
    <main class="container py-4">
      <div class="row g-3">
        <div class="col-12 col-md-6 col-xl-4">
          <article class="card h-100">
            <div class="card-body">
              <h2 class="h5 card-title">A flexible card</h2>
              <p class="card-text">One column on small screens, two at medium, three at wide.</p>
            </div>
          </article>
        </div>
      </div>
    </main>
  </body>
</html>`;

const testCases = [
    [
        "Narrow phone",
        "Check that text wraps, controls stay usable, and there is no sideways page scroll.",
    ],
    [
        "Phone landscape",
        "Rotate the device and confirm the layout does not rely on one orientation.",
    ],
    ["Tablet width", "Check that columns and navigation change at the intended breakpoints."],
    [
        "Desktop browser",
        "Test the full layout, hover states, keyboard navigation, and longer content.",
    ],
    [
        "Zoom and text scaling",
        "Increase browser zoom and verify content stays visible and operable.",
    ],
    [
        "Touch and keyboard",
        "Try tap targets on touch devices and Tab, Enter, and Escape with a keyboard.",
    ],
];

const BrowsersAndDevices = () => (
    <article className={styles.page}>
        <div className={styles.content}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">Home</NavLink>
                <span aria-hidden="true">/</span>
                <NavLink to="/getting-started">Getting started</NavLink>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Browsers and devices</span>
            </nav>

            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>
                        <FiMonitor aria-hidden="true" /> GETTING STARTED / 04
                    </p>
                    <h1>Build for screens people actually use.</h1>
                    <p className={styles.heroText}>
                        Bootstrap is designed to work across current major browsers and device
                        sizes. Learn what its support policy means, set up the viewport correctly,
                        and test the details that a desktop preview can miss.
                    </p>
                    <div className={styles.heroActions}>
                        <a className={styles.primaryButton} href="#responsive-foundation">
                            Start with the viewport <FiArrowDown aria-hidden="true" />
                        </a>
                        <a
                            className={styles.textLink}
                            href="https://getbootstrap.com/docs/5.3/getting-started/browsers-devices/"
                            rel="noreferrer"
                            target="_blank"
                        >
                            Official support guide <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div aria-label="Responsive devices" className={styles.heroVisual}>
                    <div className={styles.visualLabel}>
                        <span>ONE PAGE</span>
                        <span>RESPONSIVE EVERYWHERE</span>
                    </div>
                    <div className={styles.deviceStage}>
                        <div className={styles.desktopFrame}>
                            <div className={styles.screenBar}>
                                <i />
                                <i />
                                <i />
                            </div>
                            <div className={styles.screenContent}>
                                <span />
                                <span />
                                <span />
                                <div>
                                    <i />
                                    <i />
                                    <i />
                                </div>
                            </div>
                            <FiMonitor aria-hidden="true" />
                        </div>
                        <div className={styles.phoneFrame}>
                            <span />
                            <FiSmartphone aria-hidden="true" />
                        </div>
                        <div className={styles.tabletFrame}>
                            <span />
                            <FiTablet aria-hidden="true" />
                        </div>
                    </div>
                    <p>Resize, rotate, zoom, tap, and test with a keyboard.</p>
                </div>
            </header>

            <div className={styles.quickFacts}>
                <div>
                    <FiSmartphone aria-hidden="true" />
                    <span>
                        <strong>Mobile first</strong> Start with narrow screens
                    </span>
                </div>
                <div>
                    <FiMonitor aria-hidden="true" />
                    <span>
                        <strong>Major browsers</strong> Support current stable releases
                    </span>
                </div>
                <div>
                    <FiEye aria-hidden="true" />
                    <span>
                        <strong>Test behavior</strong> Check more than appearance
                    </span>
                </div>
            </div>

            <section aria-labelledby="responsive-foundation" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>01 / RESPONSIVE FOUNDATION</p>
                    <h2 id="responsive-foundation">Tell the browser to use the device width</h2>
                    <p>
                        Mobile browsers can use a wider virtual layout viewport unless your document
                        declares the viewport settings. Bootstrap’s responsive layout expects the
                        page width to match the device width. Include the viewport meta element in
                        the document head and keep zoom enabled for accessibility.
                    </p>
                </div>
                <div className={styles.codeLayout}>
                    <CodeBlock label="Responsive HTML starter">{viewportExample}</CodeBlock>
                    <aside className={styles.callout}>
                        <FiTarget aria-hidden="true" />
                        <div>
                            <h3>What does the viewport tag do?</h3>
                            <p>
                                <code>width=device-width</code> matches the layout viewport to the
                                device’s screen width. <code>initial-scale=1</code> sets the initial
                                zoom level. Together, they help responsive CSS media queries behave
                                as expected on phones.
                            </p>
                        </div>
                    </aside>
                </div>
            </section>

            <section aria-labelledby="supported-platforms" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>02 / SUPPORT POLICY</p>
                    <h2 id="supported-platforms">What “supported” means</h2>
                    <p>
                        Bootstrap 5.3 supports the latest stable releases of major browsers and
                        platforms. Its documented browser target list also specifies minimum
                        versions and excludes browsers that are no longer maintained. Support
                        policies can change, so check the current official guide when a project has
                        strict browser requirements.
                    </p>
                </div>
                <div className={styles.platformGrid}>
                    <article className={styles.platformCard}>
                        <span className={styles.platformIcon}>
                            <FiMonitor aria-hidden="true" />
                        </span>
                        <h3>Desktop</h3>
                        <p>
                            Current stable Chrome, Firefox, Edge, Opera, and Safari releases are
                            supported on their listed platforms.
                        </p>
                        <span className={styles.status}>
                            <FiCheck aria-hidden="true" /> Major current browsers
                        </span>
                    </article>
                    <article className={styles.platformCard}>
                        <span className={styles.platformIcon}>
                            <FiSmartphone aria-hidden="true" />
                        </span>
                        <h3>Mobile</h3>
                        <p>
                            Bootstrap supports current default mobile browsers, including Chrome and
                            Firefox on Android and Safari on iOS.
                        </p>
                        <span className={styles.status}>
                            <FiCheck aria-hidden="true" /> Phones and tablets
                        </span>
                    </article>
                    <article className={styles.platformCard}>
                        <span className={styles.platformIcon}>
                            <FiAlertTriangle aria-hidden="true" />
                        </span>
                        <h3>Legacy browsers</h3>
                        <p>
                            Internet Explorer is not supported by Bootstrap 5.3. Older browsers may
                            render differently or miss features.
                        </p>
                        <span className={styles.unsupported}>Internet Explorer unsupported</span>
                    </article>
                </div>
                <div className={styles.policyNote}>
                    <FiShield aria-hidden="true" />
                    <p>
                        <strong>Support does not mean identical pixels.</strong> Browser rendering
                        engines, operating systems, fonts, and input methods can differ. Aim for a
                        consistent usable experience, then fix issues that matter to your users.
                    </p>
                </div>
            </section>

            <section aria-labelledby="bootstrap-across-devices" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>03 / HOW BOOTSTRAP HELPS</p>
                    <h2 id="bootstrap-across-devices">Responsive classes adapt your layout</h2>
                    <p>
                        Bootstrap uses a mobile-first approach. A class without a breakpoint applies
                        from the smallest size upward; a breakpoint class changes a property at that
                        breakpoint and above. Combine them to describe how content should rearrange.
                    </p>
                </div>
                <div className={styles.breakpointRail}>
                    <div>
                        <span>SMALL</span>
                        <strong>1 column</strong>
                        <code>col-12</code>
                        <small>Phone portrait</small>
                    </div>
                    <div>
                        <span>MEDIUM</span>
                        <strong>2 columns</strong>
                        <code>col-md-6</code>
                        <small>Tablet and up</small>
                    </div>
                    <div>
                        <span>EXTRA LARGE</span>
                        <strong>3 columns</strong>
                        <code>col-xl-4</code>
                        <small>Wide desktop</small>
                    </div>
                </div>
                <div className={styles.examplePanel}>
                    <div className={styles.exampleText}>
                        <h3>Read the class sequence</h3>
                        <p>
                            <code>col-12</code> makes each card full width by default. From the
                            medium breakpoint, <code>col-md-6</code> makes each take half a row. At
                            extra large, <code>col-xl-4</code> makes each take one third.
                        </p>
                    </div>
                    <div
                        className={styles.examplePreview}
                        aria-label="Three cards changing from one to three columns"
                    >
                        <div>
                            <span>01</span>
                            <i />
                        </div>
                        <div>
                            <span>02</span>
                            <i />
                        </div>
                        <div>
                            <span>03</span>
                            <i />
                        </div>
                    </div>
                </div>
            </section>

            <section aria-labelledby="testing-checklist" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>04 / PRACTICAL TESTING</p>
                    <h2 id="testing-checklist">A browser and device test checklist</h2>
                    <p>
                        You do not need every physical device to catch common issues. Start with
                        browser developer tools, then test on real phones or tablets for touch,
                        scrolling, and text input behavior.
                    </p>
                </div>
                <ol className={styles.testList}>
                    {testCases.map(([title, description], index) => (
                        <li key={title}>
                            <span className={styles.testNumber}>
                                {String(index + 1).padStart(2, "0")}
                            </span>
                            <div>
                                <h3>{title}</h3>
                                <p>{description}</p>
                            </div>
                            <FiCheck aria-hidden="true" />
                        </li>
                    ))}
                </ol>
            </section>

            <section aria-labelledby="known-mobile-details" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>05 / DETAILS TO WATCH</p>
                    <h2 id="known-mobile-details">Pay extra attention to touch and scrolling</h2>
                    <p>
                        Responsive layout is only part of device support. Modals, dropdowns, and
                        forms introduce interaction details that may feel different on touch
                        screens.
                    </p>
                </div>
                <div className={styles.detailGrid}>
                    <article>
                        <span>
                            <FiSmartphone aria-hidden="true" />
                        </span>
                        <h3>Touch targets</h3>
                        <p>
                            Make buttons and links easy to tap. Do not rely on hover to reveal
                            important information or actions.
                        </p>
                    </article>
                    <article>
                        <span>
                            <FiMonitor aria-hidden="true" />
                        </span>
                        <h3>Zoom and overflow</h3>
                        <p>
                            Test long tables, dialogs, menus, and code blocks at narrow widths and
                            increased zoom.
                        </p>
                    </article>
                    <article>
                        <span>
                            <FiAlertTriangle aria-hidden="true" />
                        </span>
                        <h3>Modal scrolling</h3>
                        <p>
                            On mobile browsers, scrolling near the top or bottom of a modal can
                            sometimes move the page behind it. Test the actual interaction on
                            devices.
                        </p>
                    </article>
                </div>
            </section>

            <section aria-labelledby="practice-support" className={styles.practiceSection}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>06 / PRACTICE WITH ANSWERS</p>
                    <h2 id="practice-support">Check your understanding</h2>
                    <p>Try each question, then expand the answer and compare your reasoning.</p>
                </div>
                <div className={styles.exerciseGrid}>
                    <article className={styles.exerciseCard}>
                        <span>QUESTION 01</span>
                        <h3>Why should a responsive page include the viewport meta element?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                It tells mobile browsers to use the device width as the layout
                                viewport and sets the initial scale. This lets responsive layouts
                                and media queries work as intended.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>QUESTION 02</span>
                        <h3>Does Bootstrap 5.3 officially support Internet Explorer?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                No. Internet Explorer is not supported by Bootstrap 5.3. If a
                                project requires it, choose a framework version and support strategy
                                that explicitly meets that requirement.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>QUESTION 03</span>
                        <h3>What should you test besides how the page looks at desktop width?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                Check narrow and rotated screens, touch targets, keyboard use,
                                browser zoom, text input, horizontal overflow, and interactive
                                components such as modals.
                            </p>
                        </details>
                    </article>
                </div>
            </section>

            <nav aria-label="Getting started lessons" className={styles.lessonFooter}>
                <NavLink className={styles.previousLink} to="/getting-started/contents">
                    <FiArrowLeft aria-hidden="true" />
                    <span>
                        <small>PREVIOUS LESSON</small>Contents
                    </span>
                </NavLink>
                <NavLink className={styles.nextLink} to="/getting-started/javascript">
                    <span>
                        <small>NEXT LESSON</small>JavaScript
                    </span>
                    <FiArrowRight aria-hidden="true" />
                </NavLink>
            </nav>
        </div>
    </article>
);

export default BrowsersAndDevices;
