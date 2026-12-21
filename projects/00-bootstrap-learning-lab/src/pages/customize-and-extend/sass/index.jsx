import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiFileText,
    FiInfo,
    FiPackage,
    FiPlay,
    FiRefreshCw,
    FiSettings,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const capabilities = [
    {
        icon: FiSettings,
        title: "Variables",
        text: "Set shared values such as theme colors, spacing, typography, and component defaults before Bootstrap uses them.",
    },
    {
        icon: FiPackage,
        title: "Maps",
        text: "Work with key-value collections that generate related families, such as theme colors, breakpoints, and utility classes.",
    },
    {
        icon: FiCode,
        title: "Functions",
        text: "Calculate or transform values during compilation. Bootstrap provides helpers for color, calculations, and more.",
    },
    {
        icon: FiFileText,
        title: "Mixins",
        text: "Reuse groups of declarations, often with responsive breakpoints or configurable arguments.",
    },
];

const steps = [
    {
        number: "01",
        title: "Install Bootstrap and Sass",
        text: "Add both packages to your project so the compiler can read Bootstrap's source Sass and write the compiled CSS.",
    },
    {
        number: "02",
        title: "Create your own Sass entry file",
        text: "Keep custom.scss in your application source folder. Never edit files inside node_modules/bootstrap.",
    },
    {
        number: "03",
        title: "Set overrides before Bootstrap consumes them",
        text: "For a full Bootstrap import, declare simple variable overrides before the import. For partial imports, follow the documented functions, variables, maps, mixins, and component order.",
    },
    {
        number: "04",
        title: "Compile the entry file",
        text: "Run Sass once to create a CSS file, or use its watch option during development to rebuild whenever your Sass source changes.",
    },
    {
        number: "05",
        title: "Load the generated CSS",
        text: "Include the compiled output in your app. Load it in place of the default Bootstrap CSS, or after Bootstrap if you intentionally keep separate overrides.",
    },
    {
        number: "06",
        title: "Test the result",
        text: "Check components, responsive layouts, keyboard focus, color contrast, and the production build after changing the theme.",
    },
];

const questions = [
    {
        question: "Why is Sass useful when customizing Bootstrap?",
        answer: "Bootstrap's source Sass lets you configure variables and maps before CSS is generated, use functions and mixins, and choose which source modules to include in a custom build.",
    },
    {
        question: "Where should I put $primary when importing all of Bootstrap?",
        answer: "Place the override in your own custom.scss before importing Bootstrap's full Sass entry point. Bootstrap variables use defaults, so your already-defined value can be kept.",
    },
    {
        question: "What happens if I put a variable override after the Bootstrap import?",
        answer: "Bootstrap has already compiled rules using that value. Changing a Sass variable afterward does not rewrite CSS that was emitted earlier. Move the override before the source that reads it, then compile again.",
    },
    {
        question: "Why do partial Sass imports need a particular order?",
        answer: "Later files depend on earlier setup. Functions are needed by variable definitions, variables supply maps, and mixins and component styles rely on those earlier pieces. Use Bootstrap's documented source order as your starting point.",
    },
    {
        question: "Does changing a Sass variable in the browser's developer tools update the page?",
        answer: "No. Sass variables exist during compilation. The browser receives CSS. For live browser changes, look for a CSS custom property that Bootstrap exposes.",
    },
    {
        question: "Can I safely remove any color from Bootstrap's theme map?",
        answer: "Not necessarily. Bootstrap components and utilities rely on required keys such as primary, success, and danger. Replacing a value is usually safer than removing a key; inspect dependencies before changing maps.",
    },
];

const Page = () => (
    <main className={styles.page}>
        <div className={styles.shell}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">Home</NavLink>
                <span aria-hidden="true">/</span>
                <NavLink to="/customize-and-extend">Customize and extend</NavLink>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Sass</span>
            </nav>

            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.kicker}>
                        <FiCode aria-hidden="true" /> CUSTOMIZE / BUILD TIME
                    </p>
                    <h1>Shape Bootstrap before CSS is built.</h1>
                    <p className={styles.heroText}>
                        Sass is Bootstrap's source styling language. Configure theme values,
                        map-driven utilities, mixins, and imports in your own entry file, then
                        compile that source into the CSS the browser uses.
                    </p>
                    <div className={styles.heroActions}>
                        <a className={styles.primaryAction} href="#sass-workflow">
                            Follow the build steps <FiArrowDown aria-hidden="true" />
                        </a>
                        <a
                            className={styles.secondaryAction}
                            href="https://getbootstrap.com/docs/5.3/customize/sass/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Bootstrap Sass guide <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div
                    className={styles.heroVisual}
                    aria-label="Sass source files compile to browser CSS"
                >
                    <div className={styles.visualTop}>
                        <span>
                            <i /> SOURCE TO STYLESHEET
                        </span>
                        <b>BUILD PIPELINE</b>
                    </div>
                    <div className={styles.pipeline}>
                        <div className={styles.sourceFile}>
                            <FiFileText aria-hidden="true" />
                            <span>
                                <b>custom.scss</b>
                                <small>your values and imports</small>
                            </span>
                            <em>SCSS</em>
                        </div>
                        <div className={styles.pipelineArrow}>
                            <span>sass compiler</span>
                            <FiArrowDown aria-hidden="true" />
                        </div>
                        <div className={styles.sourceFile}>
                            <FiPackage aria-hidden="true" />
                            <span>
                                <b>Bootstrap source</b>
                                <small>variables, maps, components</small>
                            </span>
                            <em>BOOTSTRAP</em>
                        </div>
                        <div className={styles.pipelineArrow}>
                            <span>compiled output</span>
                            <FiArrowDown aria-hidden="true" />
                        </div>
                        <div className={styles.outputFile}>
                            <FiCode aria-hidden="true" />
                            <span>
                                <b>custom.css</b>
                                <small>styles loaded by the browser</small>
                            </span>
                            <em>CSS</em>
                        </div>
                    </div>
                    <div className={styles.visualFoot}>
                        <span>CHANGE SOURCE</span>
                        <FiArrowRight aria-hidden="true" />
                        <b>BUILD CSS</b>
                        <FiArrowRight aria-hidden="true" />
                        <span>RUN APP</span>
                    </div>
                </div>
            </header>

            <section className={styles.introSection}>
                <div>
                    <p className={styles.sectionLabel}>THE CORE IDEA</p>
                    <h2>Sass is the recipe. CSS is the finished stylesheet.</h2>
                </div>
                <div className={styles.introCopy}>
                    <p>
                        The browser understands CSS, not Sass variables or mixins. A Sass compiler
                        reads your source files, resolves variables and functions, expands mixins
                        and imports, and writes CSS output. When you update a Sass variable, compile
                        again so the browser receives the new result.
                    </p>
                    <p>
                        This lesson follows Bootstrap 5.3's Sass source setup. The same core idea
                        applies to other versions, but file names and build recommendations can
                        change. Check the documentation for the Bootstrap version installed in your
                        project.
                    </p>
                </div>
            </section>

            <section className={styles.capabilitySection}>
                <div className={styles.sectionHeading}>
                    <div>
                        <p className={styles.sectionLabel}>01 / WHAT SASS GIVES YOU</p>
                        <h2>Four building blocks behind Bootstrap's theme.</h2>
                    </div>
                    <p>
                        These source tools are evaluated by the compiler and help generate
                        consistent styles.
                    </p>
                </div>
                <div className={styles.capabilityGrid}>
                    {capabilities.map(({ icon: Icon, title, text }, index) => (
                        <article key={title}>
                            <span className={styles.capabilityNumber}>0{index + 1}</span>
                            <Icon aria-hidden="true" />
                            <h3>{title}</h3>
                            <p>{text}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section className={styles.workflowSection} id="sass-workflow">
                <div className={styles.sectionHeading}>
                    <div>
                        <p className={styles.sectionLabel}>02 / BEGINNER WORKFLOW</p>
                        <h2>From npm package to a custom Bootstrap stylesheet.</h2>
                    </div>
                    <p>
                        Keep source files and generated output separate, so the build is
                        reproducible.
                    </p>
                </div>
                <div className={styles.installCard}>
                    <div>
                        <FiPackage aria-hidden="true" />
                        <span>
                            <b>Install the packages</b>
                            <small>Run this from your project folder</small>
                        </span>
                    </div>
                    <code>npm install bootstrap sass</code>
                </div>
                <div className={styles.fileMap}>
                    <div className={styles.fileTree}>
                        <span className={styles.treeRoot}>your-project/</span>
                        <span className={styles.treeFolder}>src/</span>
                        <span className={styles.treeFile}>scss/custom.scss</span>
                        <span className={styles.treeFolder}>public/</span>
                        <span className={styles.treeFile}>
                            css/custom.css <small>generated</small>
                        </span>
                        <span className={styles.treeFolder}>node_modules/</span>
                        <span className={styles.treePackage}>
                            bootstrap/scss/ <small>dependency source</small>
                        </span>
                    </div>
                    <div className={styles.fileExplanation}>
                        <p className={styles.miniLabel}>KEEP YOUR SOURCE SEPARATE</p>
                        <h3>Only edit files you own.</h3>
                        <p>
                            Your <code>custom.scss</code> is where you set variables and import
                            Bootstrap. The compiled CSS is build output. Bootstrap's package stays
                            under <code>node_modules</code> and should not be edited by hand.
                        </p>
                        <div>
                            <FiCheck aria-hidden="true" /> Commit your custom Sass source.
                        </div>
                        <div>
                            <FiCheck aria-hidden="true" /> Regenerate CSS from a clean install.
                        </div>
                    </div>
                </div>
                <div className={styles.stepsGrid}>
                    {steps.map((step) => (
                        <article key={step.number}>
                            <span>{step.number}</span>
                            <h3>{step.title}</h3>
                            <p>{step.text}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section className={styles.fullImportSection}>
                <div className={styles.codeIntro}>
                    <p className={styles.sectionLabel}>03 / SIMPLEST CONFIGURATION</p>
                    <h2>Override defaults, then import all of Bootstrap.</h2>
                    <p>
                        This is a good first Sass build when you want Bootstrap's complete
                        stylesheet but need to adjust a few defaults. These variable assignments
                        happen before Bootstrap reads them.
                    </p>
                    <div className={styles.tipBox}>
                        <FiCheck aria-hidden="true" />
                        <span>
                            <b>Why the order matters:</b> Sass runs top to bottom. The override must
                            exist before Bootstrap's variables and component rules are evaluated.
                        </span>
                    </div>
                </div>
                <div className={styles.codeCard}>
                    <div className={styles.codeHeader}>
                        <span>
                            <i />
                            <i />
                            <i />
                        </span>
                        <b>src/scss/custom.scss</b>
                        <small>BOOTSTRAP 5.3</small>
                    </div>
                    <pre>
                        <code>{`// 1. Set your defaults before importing Bootstrap.
$primary: #6b4e8a;
$enable-rounded: true;
$spacer: 1rem;

// 2. Import Bootstrap after the overrides.
@import "../../node_modules/bootstrap/scss/bootstrap";

// 3. Put project-specific rules after Bootstrap.
.brand-panel {
  border-color: $primary;
}`}</code>
                    </pre>
                    <div className={styles.codeFooter}>
                        <FiInfo aria-hidden="true" />
                        <span>
                            This full import is easy to start with. If you call Bootstrap Sass
                            functions in your overrides, or import selected partials, use the more
                            detailed ordering shown in the next section.
                        </span>
                    </div>
                </div>
            </section>

            <section className={styles.orderSection}>
                <div className={styles.orderIntro}>
                    <p className={styles.sectionLabel}>04 / IMPORT ORDER</p>
                    <h2>Why are functions and variables first?</h2>
                    <p>
                        Bootstrap's source files depend on one another. For a partial build, start
                        from the documented order and add only the pieces your project needs. This
                        example shows the setup sequence, not a complete stylesheet by itself.
                    </p>
                    <a
                        href="https://getbootstrap.com/docs/5.3/customize/sass/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        See the complete official import stack <FiExternalLink aria-hidden="true" />
                    </a>
                </div>
                <div className={styles.orderFlow}>
                    <div>
                        <span>01</span>
                        <b>Functions</b>
                        <small>Provide helpers for later values.</small>
                        <code>@import "functions";</code>
                    </div>
                    <FiArrowRight aria-hidden="true" />
                    <div>
                        <span>02</span>
                        <b>Your overrides</b>
                        <small>Set values before defaults are consumed.</small>
                        <code>$primary: #6b4e8a;</code>
                    </div>
                    <FiArrowRight aria-hidden="true" />
                    <div>
                        <span>03</span>
                        <b>Variables and maps</b>
                        <small>Define defaults and derived collections.</small>
                        <code>variables → maps</code>
                    </div>
                    <FiArrowRight aria-hidden="true" />
                    <div>
                        <span>04</span>
                        <b>Mixins and styles</b>
                        <small>Build utilities, layout, and components.</small>
                        <code>mixins → components</code>
                    </div>
                </div>
            </section>

            <section className={styles.compileSection}>
                <div className={styles.compileIntro}>
                    <p className={styles.sectionLabel}>05 / COMPILE AND WATCH</p>
                    <h2>Ask Sass to rebuild when your source changes.</h2>
                    <p>
                        Use a one-time build before checking production output. During development,
                        use watch mode to keep the output CSS in sync while you edit.
                    </p>
                    <div className={styles.compileNote}>
                        <FiRefreshCw aria-hidden="true" />
                        <span>
                            <b>Watch mode is a development convenience.</b> Your production build
                            should run Sass as part of the normal build process, then serve the
                            generated CSS.
                        </span>
                    </div>
                </div>
                <div className={styles.commandStack}>
                    <div>
                        <span>
                            <FiPlay aria-hidden="true" /> ONE-TIME BUILD
                        </span>
                        <code>npx sass src/scss/custom.scss public/css/custom.css</code>
                    </div>
                    <div>
                        <span>
                            <FiRefreshCw aria-hidden="true" /> WATCH DURING DEVELOPMENT
                        </span>
                        <code>npx sass --watch src/scss/custom.scss:public/css/custom.css</code>
                    </div>
                    <div>
                        <span>
                            <FiCode aria-hidden="true" /> MINIFIED PRODUCTION OUTPUT
                        </span>
                        <code>
                            npx sass --style=compressed src/scss/custom.scss public/css/custom.css
                        </code>
                    </div>
                </div>
            </section>

            <section className={styles.compileResult}>
                <div>
                    <p className={styles.sectionLabel}>06 / CONNECT THE OUTPUT</p>
                    <h2>The page uses the CSS file, not the Sass file.</h2>
                    <p>
                        After compilation, link the generated stylesheet in your HTML or import it
                        from your app's entry point. If you also load Bootstrap's regular compiled
                        CSS, make sure the order is intentional to avoid duplicate and conflicting
                        rules.
                    </p>
                </div>
                <div className={styles.htmlCard}>
                    <div className={styles.codeHeader}>
                        <span>
                            <i />
                            <i />
                            <i />
                        </span>
                        <b>index.html</b>
                    </div>
                    <pre>
                        <code>{`<link
  rel="stylesheet"
  href="/css/custom.css"
>

<button class="btn btn-primary">
  Save changes
</button>`}</code>
                    </pre>
                    <div className={styles.resultLabel}>
                        <FiCheck aria-hidden="true" /> custom.css is the compiler output loaded by
                        the browser
                    </div>
                </div>
            </section>

            <section className={styles.troubleshootSection}>
                <div className={styles.sectionHeading}>
                    <div>
                        <p className={styles.sectionLabel}>07 / COMMON PROBLEMS</p>
                        <h2>When a Sass override does not show up.</h2>
                    </div>
                    <p>Check the build pipeline in order before changing more variables.</p>
                </div>
                <div className={styles.troubleGrid}>
                    <article>
                        <b>Variable was declared too late</b>
                        <p>
                            Move it before the Bootstrap source file that reads the variable, then
                            compile again.
                        </p>
                    </article>
                    <article>
                        <b>The browser is loading another CSS file</b>
                        <p>
                            Inspect the Network and Styles panels. Confirm the compiled file path
                            and stylesheet order.
                        </p>
                    </article>
                    <article>
                        <b>The output was not rebuilt</b>
                        <p>
                            Run the compile command again or confirm your Sass watch process is
                            still running.
                        </p>
                    </article>
                    <article>
                        <b>A map key was removed</b>
                        <p>
                            Bootstrap may rely on required theme keys. Try replacing a color value
                            instead of removing the key.
                        </p>
                    </article>
                    <article>
                        <b>Only one partial was imported</b>
                        <p>
                            Bootstrap partials have dependencies. Follow the official source import
                            order and include required styles.
                        </p>
                    </article>
                    <article>
                        <b>Old compiled output is cached</b>
                        <p>
                            Rebuild, refresh the page, and verify the served CSS response contains
                            your latest value.
                        </p>
                    </article>
                </div>
            </section>

            <section className={styles.practiceSection}>
                <div className={styles.sectionHeading}>
                    <div>
                        <p className={styles.sectionLabel}>08 / PRACTICE</p>
                        <h2>Exercises with answers.</h2>
                    </div>
                    <p>Try each scenario first, then open its answer.</p>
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
                    <h2>Create a small theme plan.</h2>
                    <p>
                        You are starting a Bootstrap 5.3 site. Give it a purple primary color,
                        rounded buttons, one extra Sass utility, and a compiled CSS file that the
                        app can load.
                    </p>
                </div>
                <div className={styles.challengeAnswer}>
                    <span>WORKED PLAN</span>
                    <ol>
                        <li>Create a project-owned Sass entry file.</li>
                        <li>
                            Set <code>$primary</code> and any supported variables before Bootstrap
                            consumes them.
                        </li>
                        <li>
                            Follow Bootstrap's source order when adding maps or selected partials.
                        </li>
                        <li>Compile to a CSS output path and include that file in the app.</li>
                        <li>
                            Test the generated utility, button states, responsive layout, and
                            production build.
                        </li>
                    </ol>
                    <p>
                        Keep the Sass source in version control. Treat generated CSS according to
                        the project's build setup.
                    </p>
                </div>
            </section>

            <nav className={styles.topicNavigation} aria-label="Sass lesson navigation">
                <NavLink to="/customize-and-extend/customization-overview">
                    <FiArrowLeft aria-hidden="true" />
                    <span>
                        <small>PREVIOUS LESSON</small>
                        <b>Customization overview</b>
                    </span>
                </NavLink>
                <NavLink to="/customize-and-extend/options">
                    <span>
                        <small>NEXT LESSON</small>
                        <b>Sass options</b>
                    </span>
                    <FiArrowRight aria-hidden="true" />
                </NavLink>
            </nav>
        </div>
    </main>
);

export default Page;
