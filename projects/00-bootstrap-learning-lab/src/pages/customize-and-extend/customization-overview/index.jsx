import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiLayers,
    FiPackage,
    FiSliders,
    FiTool,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const methods = [
    {
        icon: FiTool,
        number: "01",
        title: "Add a scoped CSS rule",
        label: "QUICK OVERRIDE",
        description:
            "Best for a small visual adjustment in one area, such as spacing a card or changing a single button style. Put your rule after Bootstrap's stylesheet and scope it with a project class.",
        example: "A class like .profile-panel .btn-brand",
        route: null,
    },
    {
        icon: FiLayers,
        number: "02",
        title: "Use CSS custom properties",
        label: "RUNTIME THEME",
        description:
            "Best when Bootstrap exposes a CSS variable for the value you want to change. The browser can apply the value without compiling Sass again.",
        example: "Override --bs-btn-bg on a button",
        route: "/customize-and-extend/css-variables",
    },
    {
        icon: FiSliders,
        number: "03",
        title: "Configure Sass variables",
        label: "BUILD-TIME THEME",
        description:
            "Best for changing global design defaults, Sass maps, generated utility families, or optional features. Edit your own Sass entry file and compile it with your build tools.",
        example: "Set $primary before Bootstrap variables",
        route: "/customize-and-extend/sass",
    },
    {
        icon: FiPackage,
        number: "04",
        title: "Import selected source modules",
        label: "CUSTOM BUILD",
        description:
            "Best when you need tighter control over which Bootstrap components enter the final CSS or JavaScript. Imports have dependencies, so preserve the documented source order.",
        example: "Import only the Sass modules you use",
        route: "/customize-and-extend/optimize",
    },
    {
        icon: FiCode,
        number: "05",
        title: "Build a project component",
        label: "NEW PATTERN",
        description:
            "Best when the design is specific to your product. Compose Bootstrap utilities and components, then create a clearly named class or React component for your own behavior.",
        example: "Create .product-summary instead of editing .card",
        route: "/customize-and-extend/component-customization",
    },
];

const questions = [
    {
        question: "I want to make every primary button in my app purple. What should I consider?",
        answer: "If the installed Bootstrap build exposes the relevant button CSS variables, overriding them can be a quick runtime change. For a theme that should consistently generate related colors and states, configure the Sass theme values and compile your stylesheet. Test focus, hover, active, disabled, and contrast states either way.",
    },
    {
        question:
            "I only need extra padding on one card. Do I need to rebuild Bootstrap with Sass?",
        answer: "Usually no. Add a project-owned class to that card and write a scoped CSS rule, or compose Bootstrap spacing utilities in the markup. Use Sass only when the change belongs in shared design defaults or generated utilities.",
    },
    {
        question: "Why should I avoid editing files inside node_modules/bootstrap?",
        answer: "Package installation or updates can replace those files, and direct edits make the change difficult to review and reproduce. Keep custom styles and Sass entry files in your project, then import Bootstrap from the package.",
    },
    {
        question: "What is the difference between a Sass variable and a CSS custom property?",
        answer: "Sass variables are resolved while the stylesheet is compiled. CSS custom properties remain in the generated CSS and can be read or overridden by the browser at runtime, within the selectors where they are defined.",
    },
    {
        question: "What should I check after a custom Bootstrap build?",
        answer: "Compile from a clean install, verify the output file is loaded after or instead of the expected Bootstrap CSS, check every changed component at small and large widths, and inspect keyboard focus, color contrast, and production errors.",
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
                <span aria-current="page">Customization overview</span>
            </nav>

            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.kicker}>
                        <FiLayers aria-hidden="true" /> CUSTOMIZE / START HERE
                    </p>
                    <h1>Choose the right way to customize.</h1>
                    <p className={styles.heroText}>
                        Bootstrap can be adapted with ordinary CSS, runtime CSS variables, Sass
                        configuration, or project-owned components. This overview helps you match
                        the tool to the change, keep your work maintainable, and avoid changing
                        Bootstrap's source files directly.
                    </p>
                    <div className={styles.heroActions}>
                        <a className={styles.primaryAction} href="#choose-method">
                            Compare the methods <FiArrowDown aria-hidden="true" />
                        </a>
                        <a
                            className={styles.secondaryAction}
                            href="https://getbootstrap.com/docs/5.3/customize/overview/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Official overview <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div
                    className={styles.heroVisual}
                    aria-label="Five layers at which you can customize Bootstrap"
                >
                    <div className={styles.visualTop}>
                        <span>
                            <i /> CUSTOMIZATION MAP
                        </span>
                        <b>CSS → SASS → BUILD</b>
                    </div>
                    <div className={styles.layerMap}>
                        <div>
                            <span>05</span>
                            <b>Project patterns</b>
                            <small>your components</small>
                            <FiTool aria-hidden="true" />
                        </div>
                        <div>
                            <span>04</span>
                            <b>Source imports</b>
                            <small>selected modules</small>
                            <FiPackage aria-hidden="true" />
                        </div>
                        <div>
                            <span>03</span>
                            <b>Sass configuration</b>
                            <small>maps and options</small>
                            <FiSliders aria-hidden="true" />
                        </div>
                        <div>
                            <span>02</span>
                            <b>CSS variables</b>
                            <small>runtime values</small>
                            <FiLayers aria-hidden="true" />
                        </div>
                        <div>
                            <span>01</span>
                            <b>Scoped CSS</b>
                            <small>local adjustments</small>
                            <FiCode aria-hidden="true" />
                        </div>
                    </div>
                    <div className={styles.visualFoot}>
                        <span>BEGIN WITH THE SMALLEST CHANGE THAT WORKS</span>
                        <FiArrowRight aria-hidden="true" />
                    </div>
                </div>
            </header>

            <section className={styles.definition}>
                <div>
                    <p className={styles.sectionLabel}>FIRST, THE IDEA</p>
                    <h2>Customize your project layer. Keep Bootstrap's package intact.</h2>
                </div>
                <div className={styles.definitionText}>
                    <p>
                        Bootstrap ships with ready-to-use CSS and JavaScript, and it also provides
                        source files and variables for deeper customization. Your project can extend
                        the compiled files or build a custom version from the source.
                    </p>
                    <p>
                        Keep your changes in your own stylesheet, Sass entry point, or component
                        files. This makes them visible in code review and keeps them safe when
                        dependencies are installed or updated.
                    </p>
                </div>
            </section>

            <section className={styles.methodsSection} id="choose-method">
                <div className={styles.sectionHeading}>
                    <div>
                        <p className={styles.sectionLabel}>01 / PICK A METHOD</p>
                        <h2>Five useful paths, from quick tweak to custom build.</h2>
                    </div>
                    <p>
                        Start with the least complex path that meets the design and delivery
                        requirement.
                    </p>
                </div>
                <div className={styles.methodList}>
                    {methods.map(
                        ({ icon: Icon, number, title, label, description, example, route }) => (
                            <article className={styles.methodCard} key={number}>
                                <div className={styles.methodNumber}>{number}</div>
                                <div className={styles.methodIcon}>
                                    <Icon aria-hidden="true" />
                                </div>
                                <div className={styles.methodBody}>
                                    <span className={styles.methodLabel}>{label}</span>
                                    <h3>{title}</h3>
                                    <p>{description}</p>
                                    <code>{example}</code>
                                </div>
                                <div className={styles.methodAction}>
                                    {route ? (
                                        <NavLink to={route}>
                                            Learn more <FiArrowRight aria-hidden="true" />
                                        </NavLink>
                                    ) : (
                                        <span>SEE CSS VARIABLES AND COMPONENT GUIDES</span>
                                    )}
                                </div>
                            </article>
                        ),
                    )}
                </div>
            </section>

            <section className={styles.decisionSection}>
                <div className={styles.sectionHeading}>
                    <div>
                        <p className={styles.sectionLabel}>02 / QUICK DECISION GUIDE</p>
                        <h2>Ask what kind of change you are making.</h2>
                    </div>
                    <p>These common requirements point to a good first lesson.</p>
                </div>
                <div className={styles.decisionGrid}>
                    <div>
                        <span className={styles.decisionSignal}>ONE PLACE</span>
                        <h3>Local look or spacing</h3>
                        <p>A specific page or component needs a small adjustment.</p>
                        <b>Try scoped CSS or utility classes.</b>
                    </div>
                    <div>
                        <span className={styles.decisionSignal}>SHARED THEME</span>
                        <h3>Reusable visual defaults</h3>
                        <p>Many buttons or components should share a theme value.</p>
                        <b>Try CSS variables or Sass.</b>
                    </div>
                    <div>
                        <span className={styles.decisionSignal}>GENERATED CSS</span>
                        <h3>Utilities and global options</h3>
                        <p>You need to change generated values or disable optional features.</p>
                        <b>Configure Sass variables and maps.</b>
                    </div>
                    <div>
                        <span className={styles.decisionSignal}>SMALLER OUTPUT</span>
                        <h3>Only ship what you use</h3>
                        <p>The production stylesheet or script includes unnecessary modules.</p>
                        <b>Review Sass and JavaScript imports.</b>
                    </div>
                </div>
            </section>

            <section className={styles.exampleSection}>
                <div className={styles.exampleIntro}>
                    <p className={styles.sectionLabel}>03 / BEGINNER EXAMPLE</p>
                    <h2>Change one button without replacing the whole theme.</h2>
                    <p>
                        In Bootstrap 5.3, the button component uses CSS custom properties for
                        several visual values. A project class lets you opt in to a different
                        appearance while keeping the standard button behavior and structure.
                    </p>
                    <div className={styles.exampleChecklist}>
                        <span>
                            <FiCheck aria-hidden="true" /> Keep the class name owned by your app
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Load the override after Bootstrap CSS
                        </span>
                        <span>
                            <FiCheck aria-hidden="true" /> Test keyboard focus and all button states
                        </span>
                    </div>
                    <NavLink to="/customize-and-extend/css-variables">
                        Study CSS custom properties <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </div>
                <div className={styles.codeCard}>
                    <div className={styles.codeHead}>
                        <span>
                            <i /> <i /> <i />
                        </span>
                        <b>app.css</b>
                        <small>PROJECT OVERRIDE</small>
                    </div>
                    <pre>
                        <code>{`.btn-berry {
  --bs-btn-color: #ffffff;
  --bs-btn-bg: #694b82;
  --bs-btn-border-color: #694b82;
  --bs-btn-hover-color: #ffffff;
  --bs-btn-hover-bg: #523a67;
  --bs-btn-hover-border-color: #523a67;
}

/* HTML usage */
<button class="btn btn-berry">
  Save settings
</button>`}</code>
                    </pre>
                    <div className={styles.codeCaption}>
                        This changes only buttons with both <code>btn</code> and{" "}
                        <code>btn-berry</code>. It does not change every button site-wide.
                    </div>
                </div>
            </section>

            <section className={styles.orderSection}>
                <div>
                    <p className={styles.sectionLabel}>04 / CHANGE ORDER</p>
                    <h2>Understand when each value takes effect.</h2>
                    <p>
                        Sass and CSS custom properties work at different times. Knowing the
                        difference prevents confusing changes that compile correctly but do not
                        affect the browser output you expected.
                    </p>
                    <NavLink to="/customize-and-extend/sass">
                        Explore the Sass workflow <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </div>
                <div className={styles.timeline}>
                    <article>
                        <span>BUILD TIME</span>
                        <div>
                            <b>Sass variables and maps</b>
                            <p>
                                Set these before Bootstrap's Sass files consume them. The compiler
                                generates CSS from those configured values.
                            </p>
                            <code>$primary: #694b82;</code>
                        </div>
                    </article>
                    <article>
                        <span>COMPILE</span>
                        <div>
                            <b>Your CSS bundle</b>
                            <p>
                                The Sass compiler writes CSS. The browser only receives the compiled
                                result, not the Sass variables themselves.
                            </p>
                            <code>custom-bootstrap.css</code>
                        </div>
                    </article>
                    <article>
                        <span>BROWSER TIME</span>
                        <div>
                            <b>CSS custom properties</b>
                            <p>
                                These remain in the stylesheet and can be read or overridden by
                                selectors while the page is running.
                            </p>
                            <code>--bs-btn-bg: #694b82;</code>
                        </div>
                    </article>
                </div>
            </section>

            <section className={styles.guardrailsSection}>
                <div className={styles.sectionHeading}>
                    <div>
                        <p className={styles.sectionLabel}>05 / MAINTAINABLE CUSTOMIZATION</p>
                        <h2>Four habits that make theme changes safer.</h2>
                    </div>
                    <p>A custom theme should remain easy to understand when the app grows.</p>
                </div>
                <div className={styles.guardrailGrid}>
                    <article>
                        <span>01</span>
                        <h3>Do not edit node_modules</h3>
                        <p>
                            Keep custom source files in your project and import Bootstrap as a
                            dependency. Package files can be replaced during installs and updates.
                        </p>
                    </article>
                    <article>
                        <span>02</span>
                        <h3>Give overrides a clear home</h3>
                        <p>
                            Use a named stylesheet or Sass entry point. Avoid scattering unexplained
                            one-off rules through unrelated files.
                        </p>
                    </article>
                    <article>
                        <span>03</span>
                        <h3>Preserve useful defaults</h3>
                        <p>
                            Keep Bootstrap's responsive behavior, semantic markup, keyboard support,
                            and component states unless you intentionally replace them.
                        </p>
                    </article>
                    <article>
                        <span>04</span>
                        <h3>Verify the built result</h3>
                        <p>
                            Inspect the computed styles and production bundle. Test the component at
                            different screen widths and with keyboard navigation.
                        </p>
                    </article>
                </div>
            </section>

            <section className={styles.practiceSection}>
                <div className={styles.sectionHeading}>
                    <div>
                        <p className={styles.sectionLabel}>06 / PRACTICE</p>
                        <h2>Questions with worked answers.</h2>
                    </div>
                    <p>Make a choice before expanding the answer and compare your reasoning.</p>
                </div>
                <div className={styles.questions}>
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
                <div className={styles.challengeBrief}>
                    <p className={styles.sectionLabel}>MINI CHALLENGE</p>
                    <h2>Choose tools for a small product redesign.</h2>
                    <p>
                        Your task is to make one dashboard card more spacious, change all primary
                        buttons to a brand color, offer a dark theme, and reduce the CSS shipped to
                        production.
                    </p>
                </div>
                <div className={styles.challengeSolution}>
                    <span>ONE REASONABLE PLAN</span>
                    <ol>
                        <li>
                            <b>Card spacing:</b> use Bootstrap spacing utilities or a scoped CSS
                            class.
                        </li>
                        <li>
                            <b>Shared button color:</b> use supported button CSS variables or
                            configure the Sass theme.
                        </li>
                        <li>
                            <b>Dark theme:</b> follow the color modes guide and check all surfaces
                            and states.
                        </li>
                        <li>
                            <b>Smaller CSS:</b> inspect Sass imports and compile only the required
                            modules.
                        </li>
                    </ol>
                    <p>
                        After each change, build and check the actual page. Avoid making all four
                        changes at once, so failures are easier to trace.
                    </p>
                </div>
            </section>

            <nav className={styles.lessonNavigation} aria-label="Customization lesson navigation">
                <NavLink to="/customize-and-extend">
                    <FiArrowLeft aria-hidden="true" />
                    <span>
                        <small>PREVIOUS</small>
                        <b>Customize and extend</b>
                    </span>
                </NavLink>
                <NavLink to="/customize-and-extend/sass">
                    <span>
                        <small>NEXT LESSON</small>
                        <b>Sass workflow</b>
                    </span>
                    <FiArrowRight aria-hidden="true" />
                </NavLink>
            </nav>
        </div>
    </main>
);

export default Page;
