import { useMemo, useState } from "react";
import {
    FiActivity,
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiDownload,
    FiExternalLink,
    FiFileText,
    FiInfo,
    FiLayers,
    FiPackage,
    FiShield,
    FiZap,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const plugins = [
    { name: "Modal", module: "modal", purpose: "Dialog windows", popper: false },
    { name: "Collapse", module: "collapse", purpose: "Expandable panels", popper: false },
    { name: "Dropdown", module: "dropdown", purpose: "Menus and pickers", popper: true },
    { name: "Tooltip", module: "tooltip", purpose: "Context hints", popper: true },
    { name: "Carousel", module: "carousel", purpose: "Rotating slides", popper: false },
    { name: "Offcanvas", module: "offcanvas", purpose: "Slide-in panels", popper: false },
];

const questions = [
    {
        question: "What is the first step in optimizing a Bootstrap bundle?",
        answer: "Measure the current production output and identify what is actually large or unused. Then make one focused change and compare the built result.",
    },
    {
        question: "Can I import only the Bootstrap JavaScript plugins I use?",
        answer: "Yes. With a module bundler, import only the needed files from bootstrap/js/dist. Dropdowns, tooltips, and popovers use Popper for positioning, so include that dependency when using them.",
    },
    {
        question: "Can I remove any Bootstrap Sass import independently?",
        answer: "Not always. Sass partials have dependencies and shared configuration. Start from the documented import order, remove only unused component imports, and compile after each change.",
    },
    {
        question: "What can go wrong when removing unused CSS automatically?",
        answer: "A scanner can miss class names built dynamically in JavaScript, templates, or a CMS. Keep every source location in the scan and safelist classes created at runtime.",
    },
    {
        question: "Does minification replace gzip or Brotli?",
        answer: "No. Minification reduces source formatting and names where safe. Compression reduces transfer size on the server. Production delivery usually uses both, but they measure different outputs.",
    },
    {
        question: "Should every stylesheet be loaded asynchronously?",
        answer: "No. Required styles can cause a flash of unstyled content or delay important rendering if loaded incorrectly. Keep critical CSS available early and defer only non-critical styles when you have measured a benefit.",
    },
];

const Page = () => {
    const [selected, setSelected] = useState(["modal", "collapse"]);
    const selectedPlugins = useMemo(
        () => plugins.filter((plugin) => selected.includes(plugin.module)),
        [selected],
    );
    const needsPopper = selectedPlugins.some((plugin) => plugin.popper);

    const togglePlugin = (module) => {
        setSelected((current) =>
            current.includes(module)
                ? current.filter((item) => item !== module)
                : [...current, module],
        );
    };

    const jsImports = selectedPlugins.length
        ? selectedPlugins
              .map((plugin) => "import 'bootstrap/js/dist/" + plugin.module + "';")
              .join("\n")
        : "// No Bootstrap JavaScript plugins selected.";
    const importLines = [
        jsImports,
        needsPopper ? "// Add @popperjs/core as a dependency for these positioning plugins." : "",
    ]
        .filter(Boolean)
        .join("\n");

    return (
        <main className={styles.page}>
            <div className={styles.shell}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/customize-and-extend">Customize and extend</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Optimize</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.kicker}>
                            <FiActivity aria-hidden="true" /> CUSTOMIZE / PRODUCTION PERFORMANCE
                        </p>
                        <h1>Ship only what your interface needs.</h1>
                        <p className={styles.heroText}>
                            Optimize Bootstrap by trimming unused Sass and JavaScript, compressing
                            production assets, and checking real delivery performance. Measure each
                            change so a smaller bundle still works across every route and state.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#bundle-planner">
                                Plan a lean JavaScript bundle <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                className={styles.secondaryAction}
                                href="https://getbootstrap.com/docs/5.3/customize/optimize/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official optimization guide <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="Four stages of a production asset optimization workflow"
                    >
                        <div className={styles.visualTop}>
                            <span>
                                <i /> PRODUCTION PIPELINE
                            </span>
                            <b>MEASURE / TRIM / VERIFY</b>
                        </div>
                        <div className={styles.pipeline}>
                            <div>
                                <span>01</span>
                                <FiFileText aria-hidden="true" />
                                <b>Source</b>
                                <small>Choose imports</small>
                            </div>
                            <i aria-hidden="true"></i>
                            <div>
                                <span>02</span>
                                <FiPackage aria-hidden="true" />
                                <b>Build</b>
                                <small>Bundle and minify</small>
                            </div>
                            <i aria-hidden="true"></i>
                            <div>
                                <span>03</span>
                                <FiZap aria-hidden="true" />
                                <b>Deliver</b>
                                <small>Compress and cache</small>
                            </div>
                        </div>
                        <div className={styles.metricStrip}>
                            <div>
                                <b>CSS</b>
                                <small>keep used styles</small>
                            </div>
                            <div>
                                <b>JS</b>
                                <small>import used plugins</small>
                            </div>
                            <div>
                                <b>HTTP</b>
                                <small>secure delivery</small>
                            </div>
                        </div>
                        <div className={styles.visualFoot}>
                            <FiActivity aria-hidden="true" />
                            <span>CHECK THE PRODUCTION BUILD</span>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div>
                        <p className={styles.sectionLabel}>THE GOAL</p>
                        <h2>Optimize the shipped experience, not a number in isolation.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            A smaller CSS or JavaScript file can help, but only if the page still
                            works and important content arrives quickly. Start with a production
                            build, record its output, and inspect what the browser downloads on your
                            real routes.
                        </p>
                        <p>
                            Bootstrap's largest opportunities often come from removing component
                            styles and plugins the project never uses. Then check compression,
                            caching, images, fonts, and rendering behavior as part of the same
                            delivery path.
                        </p>
                        <div className={styles.infoCallout}>
                            <FiInfo aria-hidden="true" />
                            <span>
                                Development bundles and production bundles differ. Compare
                                production builds and actual transferred sizes when judging an
                                optimization.
                            </span>
                        </div>
                    </div>
                </section>

                <section className={styles.workflowSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>01 / FOUR OPTIMIZATION LAYERS</p>
                            <h2>Reduce input, build well, deliver efficiently.</h2>
                        </div>
                        <p>
                            Work from source selection through network delivery. Each layer has its
                            own tools and checks.
                        </p>
                    </div>
                    <div className={styles.workflowGrid}>
                        <article>
                            <span>01</span>
                            <FiLayers aria-hidden="true" />
                            <h3>Choose source</h3>
                            <p>
                                Import only Sass components and JavaScript plugins used by the app.
                            </p>
                            <small>Less unused framework code</small>
                        </article>
                        <article>
                            <span>02</span>
                            <FiCode aria-hidden="true" />
                            <h3>Build output</h3>
                            <p>
                                Compile, tree-shake where supported, and minify production assets.
                            </p>
                            <small>Smaller generated files</small>
                        </article>
                        <article>
                            <span>03</span>
                            <FiDownload aria-hidden="true" />
                            <h3>Deliver assets</h3>
                            <p>
                                Use compression, sensible caching, HTTPS, and efficient image
                                formats.
                            </p>
                            <small>Faster transfer and reuse</small>
                        </article>
                        <article>
                            <span>04</span>
                            <FiActivity aria-hidden="true" />
                            <h3>Measure again</h3>
                            <p>
                                Compare production output and test page behavior at real
                                breakpoints.
                            </p>
                            <small>Keep the user experience intact</small>
                        </article>
                    </div>
                </section>

                <section className={styles.plannerSection} id="bundle-planner">
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>
                                02 / INTERACTIVE JAVASCRIPT PLANNER
                            </p>
                            <h2>Build imports from the plugins you use.</h2>
                        </div>
                        <p>
                            Select the Bootstrap plugins this sample app needs. The code panel
                            updates and flags when a positioning dependency is relevant.
                        </p>
                    </div>
                    <div className={styles.planner}>
                        <aside className={styles.pluginPicker}>
                            <p className={styles.miniLabel}>USED INTERACTIONS</p>
                            <div className={styles.pluginList}>
                                {plugins.map((plugin) => (
                                    <label className={styles.pluginOption} key={plugin.module}>
                                        <input
                                            checked={selected.includes(plugin.module)}
                                            onChange={() => togglePlugin(plugin.module)}
                                            type="checkbox"
                                        />
                                        <span className={styles.pluginCopy}>
                                            <b>{plugin.name}</b>
                                            <small>{plugin.purpose}</small>
                                        </span>
                                        {plugin.popper && (
                                            <span className={styles.dependencyTag}>POPPER</span>
                                        )}
                                    </label>
                                ))}
                            </div>
                            <div className={styles.selectionSummary}>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>
                                        {selectedPlugins.length} plugin
                                        {selectedPlugins.length === 1 ? "" : "s"} selected
                                    </b>
                                    <small>
                                        This planner shows import choices, not measured byte
                                        savings.
                                    </small>
                                </span>
                            </div>
                            <div className={styles.caution}>
                                <FiInfo aria-hidden="true" />
                                <span>
                                    Check your app's actual interactions before removing a plugin. A
                                    component may be used on a route or state you have not opened
                                    yet.
                                </span>
                            </div>
                        </aside>
                        <div className={styles.importPreview}>
                            <div className={styles.codeHeader}>
                                <span>
                                    <i />
                                    <i />
                                    <i />
                                </span>
                                <b>src/js/main.js</b>
                                <small>SELECTIVE IMPORTS</small>
                            </div>
                            <pre>
                                <code>{importLines}</code>
                            </pre>
                            <div className={styles.dependencyStatus}>
                                {needsPopper ? (
                                    <>
                                        <FiInfo aria-hidden="true" />
                                        <span>
                                            <b>Popper dependency required</b>
                                            <small>
                                                Add @popperjs/core for dropdown and tooltip
                                                positioning.
                                            </small>
                                        </span>
                                    </>
                                ) : (
                                    <>
                                        <FiCheck aria-hidden="true" />
                                        <span>
                                            <b>No Popper-dependent plugin selected</b>
                                            <small>
                                                This selection does not need Popper for positioning.
                                            </small>
                                        </span>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                <section className={styles.cssSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>03 / TRIM SASS CAREFULLY</p>
                            <h2>Import only styles the interface needs.</h2>
                        </div>
                        <p>
                            Start with Bootstrap's documented Sass import order. Remove unused
                            component partials while keeping shared dependencies and configuration
                            intact.
                        </p>
                    </div>
                    <div className={styles.cssGrid}>
                        <div className={styles.codeCard}>
                            <div className={styles.codeHeader}>
                                <span>
                                    <i />
                                    <i />
                                    <i />
                                </span>
                                <b>custom.scss</b>
                                <small>SIMPLIFIED IMPORT PLAN</small>
                            </div>
                            <pre>
                                <code>
                                    {[
                                        "// Configuration and dependencies",
                                        '@import "functions";',
                                        '@import "variables";',
                                        '@import "variables-dark";',
                                        '@import "maps";',
                                        '@import "mixins";',
                                        "",
                                        "// Core styles used by the app",
                                        '@import "root";',
                                        '@import "reboot";',
                                        '@import "type";',
                                        '@import "grid";',
                                        '@import "buttons";',
                                        '@import "forms";',
                                        "",
                                        "// Generate selected utilities last",
                                        '@import "utilities/api";',
                                    ].join("\n")}
                                </code>
                            </pre>
                        </div>
                        <div className={styles.cssNotes}>
                            <article>
                                <span>KEEP</span>
                                <div>
                                    <b>Configuration and shared pieces</b>
                                    <p>
                                        Functions, variables, maps, mixins, and root setup support
                                        later imports.
                                    </p>
                                </div>
                            </article>
                            <article>
                                <span>SELECT</span>
                                <div>
                                    <b>Used layout and components</b>
                                    <p>
                                        Keep the component styles that appear in the shipped
                                        interface and its states.
                                    </p>
                                </div>
                            </article>
                            <article>
                                <span>CHECK</span>
                                <div>
                                    <b>Dependencies and utilities</b>
                                    <p>
                                        Partial dependencies vary. Compile and test after every
                                        import change.
                                    </p>
                                </div>
                            </article>
                            <NavLink to="/customize-and-extend/sass">
                                Review Sass import order <FiArrowRight aria-hidden="true" />
                            </NavLink>
                        </div>
                    </div>
                    <div className={styles.noteBand}>
                        <FiShield aria-hidden="true" />
                        <span>
                            Do not delete a Sass partial just because its name is absent from your
                            markup. Bootstrap partials can depend on shared variables, mixins, and
                            functions.
                        </span>
                    </div>
                </section>

                <section className={styles.unusedSection}>
                    <div className={styles.unusedIntro}>
                        <p className={styles.sectionLabel}>04 / REMOVE UNUSED CSS</p>
                        <h2>Automatic pruning needs complete source visibility.</h2>
                        <p>
                            A CSS pruning tool scans source files for class names and removes rules
                            it does not find. That can shrink a framework stylesheet, but dynamic
                            markup can hide class names from the scanner.
                        </p>
                        <div className={styles.caution}>
                            <FiInfo aria-hidden="true" />
                            <span>
                                Scan every template, route, and content source. Safelist classes
                                composed at runtime, used in a CMS, or added by a third-party
                                widget.
                            </span>
                        </div>
                    </div>
                    <div className={styles.scanCard}>
                        <div className={styles.scanHeader}>
                            <FiFileText aria-hidden="true" />
                            <span>SCAN INPUTS</span>
                        </div>
                        <div>
                            <FiCheck aria-hidden="true" />
                            <span>React source and route components</span>
                        </div>
                        <div>
                            <FiCheck aria-hidden="true" />
                            <span>HTML templates and content files</span>
                        </div>
                        <div>
                            <FiCheck aria-hidden="true" />
                            <span>Dynamic class variants and safelist</span>
                        </div>
                        <div className={styles.scanResult}>
                            <span>OUTPUT</span>
                            <b>Keep rules that the app can render</b>
                        </div>
                    </div>
                </section>

                <section className={styles.deliverySection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>05 / MINIFY, COMPRESS, CACHE</p>
                            <h2>Different delivery steps solve different costs.</h2>
                        </div>
                        <p>
                            Production build tools minify assets. Your server or CDN controls
                            transfer compression, caching, and secure delivery.
                        </p>
                    </div>
                    <div className={styles.deliveryGrid}>
                        <article>
                            <span>BUILD</span>
                            <FiCode aria-hidden="true" />
                            <h3>Minify</h3>
                            <p>
                                Remove unnecessary formatting and shorten safe output during
                                production builds.
                            </p>
                            <small>Check: generated file size</small>
                        </article>
                        <article>
                            <span>NETWORK</span>
                            <FiZap aria-hidden="true" />
                            <h3>Compress</h3>
                            <p>
                                Serve Brotli or gzip where supported to reduce bytes transferred
                                over the network.
                            </p>
                            <small>Check: transferred size</small>
                        </article>
                        <article>
                            <span>REPEAT VISITS</span>
                            <FiPackage aria-hidden="true" />
                            <h3>Cache</h3>
                            <p>
                                Use versioned asset URLs and long-lived cache headers for immutable
                                files.
                            </p>
                            <small>Check: cache response headers</small>
                        </article>
                        <article>
                            <span>SECURITY</span>
                            <FiShield aria-hidden="true" />
                            <h3>Use HTTPS</h3>
                            <p>
                                Secure the connection for pages and assets, including third-party
                                resources.
                            </p>
                            <small>Check: no mixed content</small>
                        </article>
                    </div>
                </section>

                <section className={styles.renderSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>06 / KEEP THE PAGE RESPONSIVE</p>
                            <h2>Small files are not the only performance measure.</h2>
                        </div>
                        <p>
                            Stylesheets can block rendering. Be deliberate about critical styles and
                            defer only non-critical work after checking the visual result.
                        </p>
                    </div>
                    <div className={styles.renderGrid}>
                        <div className={styles.renderCard}>
                            <div className={styles.renderLine}>
                                <span className={styles.renderDot}></span>
                                <span>HTML response</span>
                                <small>document</small>
                            </div>
                            <div className={styles.renderLine}>
                                <span className={styles.renderDot}></span>
                                <span>Critical stylesheet</span>
                                <small>needed to paint</small>
                            </div>
                            <div className={styles.renderLine}>
                                <span className={styles.renderDotMuted}></span>
                                <span>Non-critical styles</span>
                                <small>defer if safe</small>
                            </div>
                            <div className={styles.renderLine}>
                                <span className={styles.renderDotMuted}></span>
                                <span>Async interactions</span>
                                <small>load when needed</small>
                            </div>
                        </div>
                        <div className={styles.renderAdvice}>
                            <FiInfo aria-hidden="true" />
                            <b>Prevent a flash of unstyled content.</b>
                            <p>
                                Keep essential layout and typography styles available before the
                                main content appears. Lazy or async loading is useful only when it
                                does not cause layout jumps or missing controls.
                            </p>
                        </div>
                    </div>
                </section>

                <section className={styles.measureSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>07 / VERIFY EVERY CHANGE</p>
                            <h2>Measure before and after the same production path.</h2>
                        </div>
                        <p>
                            Record both build output and browser behavior. A smaller artifact that
                            drops a menu or breaks a breakpoint is not an optimization.
                        </p>
                    </div>
                    <div className={styles.measureSteps}>
                        <article>
                            <span>01</span>
                            <div>
                                <b>Build in production mode</b>
                                <p>
                                    Use the production command and keep the build output for
                                    comparison.
                                </p>
                            </div>
                        </article>
                        <article>
                            <span>02</span>
                            <div>
                                <b>Inspect transfer and caching</b>
                                <p>
                                    Check compressed bytes, request count, cache headers, and
                                    network waterfalls.
                                </p>
                            </div>
                        </article>
                        <article>
                            <span>03</span>
                            <div>
                                <b>Test routes and states</b>
                                <p>
                                    Open menus, dialogs, forms, responsive layouts, and color modes.
                                </p>
                            </div>
                        </article>
                        <article>
                            <span>04</span>
                            <div>
                                <b>Compare real user experience</b>
                                <p>
                                    Use browser performance tools on representative devices and
                                    network conditions.
                                </p>
                            </div>
                        </article>
                    </div>
                </section>

                <section className={styles.practiceSection}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <p className={styles.sectionLabel}>08 / PRACTICE</p>
                            <h2>Questions with worked answers.</h2>
                        </div>
                        <p>
                            Try to identify which optimization layer applies before revealing each
                            answer.
                        </p>
                    </div>
                    <div className={styles.questionList}>
                        {questions.map((item, index) => (
                            <details key={item.question}>
                                <summary>
                                    <span>{String(index + 1).padStart(2, "0")}</span>
                                    <b>{item.question}</b>
                                    <FiArrowDown aria-hidden="true" />
                                </summary>
                                <p>
                                    <strong>Answer:</strong> {item.answer}
                                </p>
                            </details>
                        ))}
                    </div>
                </section>

                <section className={styles.challengeSection}>
                    <div>
                        <p className={styles.sectionLabel}>MINI CHALLENGE</p>
                        <h2>Trim a small Bootstrap app safely.</h2>
                        <p>
                            A product page uses buttons, a modal, and a responsive grid. It does not
                            use carousels or tooltips. The first production build includes the full
                            Bootstrap JavaScript bundle and CSS.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <span>WORKED PLAN</span>
                        <ol>
                            <li>
                                Record the production CSS and JavaScript output sizes and inspect
                                the network transfer.
                            </li>
                            <li>
                                Import only the needed Sass component partials while retaining
                                required shared imports.
                            </li>
                            <li>
                                Import only the modal plugin from Bootstrap JavaScript, then confirm
                                the app does not depend on bundle side effects.
                            </li>
                            <li>
                                Run CSS pruning only after including all source files and
                                safelisting dynamic classes.
                            </li>
                            <li>
                                Build again, verify minification and compression, then test the
                                modal, buttons, grid breakpoints, and keyboard interaction.
                            </li>
                        </ol>
                    </div>
                </section>

                <nav className={styles.topicNavigation} aria-label="Optimize lesson navigation">
                    <NavLink to="/customize-and-extend/css-variables">
                        <FiArrowLeft aria-hidden="true" />
                        <span>
                            <small>PREVIOUS LESSON</small>
                            <b>CSS variables</b>
                        </span>
                    </NavLink>
                    <NavLink to="/customize-and-extend">
                        <span>
                            <small>BACK TO TOPIC</small>
                            <b>Customize and extend</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </nav>
            </div>
        </main>
    );
};

export default Page;
