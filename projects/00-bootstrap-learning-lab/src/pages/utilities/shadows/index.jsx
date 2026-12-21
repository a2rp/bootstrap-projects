import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiEye,
    FiInfo,
    FiLayers,
    FiSliders,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const shadowLevels = ["none", "sm", "regular", "lg"];
const demoShadows = {
    none: "none",
    sm: "0 0.125rem 0.25rem rgb(18 25 33 / 8%)",
    regular: "0 0.5rem 1rem rgb(18 25 33 / 15%)",
    lg: "0 1rem 3rem rgb(18 25 33 / 18%)",
};
const utilityClasses = { none: "shadow-none", sm: "shadow-sm", regular: "shadow", lg: "shadow-lg" };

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

const ShadowsPage = () => {
    const [level, setLevel] = useState("regular");
    const [surface, setSurface] = useState("light");

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/utilities">Utilities</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Shadows</span>
                </nav>
                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> UTILITIES / SHADOWS
                        </p>
                        <h1>Give surfaces a clear sense of depth.</h1>
                        <p className={styles.heroText}>
                            Bootstrap shadow utilities add or remove a box shadow. Compare the four
                            built-in levels, learn where shadows help, and see when a shadow should
                            not carry the meaning on its own.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#shadow-playground">
                                Try the shadow controls <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/utilities/shadows/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official Bootstrap guide <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div className={styles.heroVisual}>
                        <div className={styles.visualTop}>
                            <span>
                                <i /> SURFACE / ELEVATION / LIGHT
                            </span>
                            <FiEye aria-hidden="true" />
                        </div>
                        <div className={styles.heroStage}>
                            <div className={styles.heroSurface}>
                                <span>FEATURE CARD</span>
                                <b>Bring this panel forward</b>
                                <small>Soft shadow, clear surface, readable content.</small>
                                <div className={styles.lightMark}></div>
                            </div>
                        </div>
                        <div className={styles.visualFoot}>
                            <span>BOOTSTRAP CLASS</span>
                            <b>shadow</b>
                        </div>
                    </div>
                </header>
                <section className={styles.introSection}>
                    <div>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>A shadow suggests separation from the surface behind it.</h2>
                    </div>
                    <p className={styles.introText}>
                        A box shadow can help cards, menus, and floating panels feel layered.
                        Bootstrap includes a no-shadow option and three preset sizes. A shadow does
                        not move an element, change its stacking order, or replace a visible border
                        when an edge needs definition.
                    </p>
                </section>
                <section className={styles.playgroundSection} id="shadow-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / INTERACTIVE SHADOW PLAYGROUND</p>
                            <h2>Adjust elevation and surface tone.</h2>
                        </div>
                        <p>
                            Select a Bootstrap shadow utility and a sample surface. The preview
                            shows how the same panel reads in each setting.
                        </p>
                    </div>
                    <div className={styles.playground}>
                        <div className={styles.controls}>
                            <div className={styles.controlHeading}>
                                <FiSliders aria-hidden="true" />
                                <b>Preview controls</b>
                                <span>LIVE</span>
                            </div>
                            <label className={styles.selectControl}>
                                <span>Shadow utility</span>
                                <select
                                    value={level}
                                    onChange={(event) => setLevel(event.target.value)}
                                >
                                    {shadowLevels.map((item) => (
                                        <option value={item} key={item}>
                                            {item === "regular"
                                                ? "Regular"
                                                : item === "sm"
                                                  ? "Small"
                                                  : item === "lg"
                                                    ? "Large"
                                                    : "None"}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <label className={styles.selectControl}>
                                <span>Surface</span>
                                <select
                                    value={surface}
                                    onChange={(event) => setSurface(event.target.value)}
                                >
                                    <option value="light">Light surface</option>
                                    <option value="dark">Dark surface</option>
                                </select>
                            </label>
                            <p className={styles.controlHint}>
                                <FiInfo aria-hidden="true" /> Shadow strength depends on the
                                surrounding color and contrast. Test it against the real surface.
                            </p>
                        </div>
                        <div className={styles.previewColumn}>
                            <div className={styles.previewHeader}>
                                <span>LIVE SURFACE PREVIEW</span>
                                <span>{level.toUpperCase()} SHADOW</span>
                            </div>
                            <div
                                className={`${styles.previewSurface} ${surface === "dark" ? styles.darkSurface : ""}`}
                            >
                                <div className={styles.previewBackdrop}>
                                    <div
                                        className={styles.previewCard}
                                        style={{ boxShadow: demoShadows[level] }}
                                    >
                                        <span className={styles.previewIcon}>
                                            <FiLayers aria-hidden="true" />
                                        </span>
                                        <div>
                                            <b>Design review</b>
                                            <p>Three items need your attention.</p>
                                        </div>
                                        <span className={styles.previewCount}>03</span>
                                    </div>
                                    <div className={styles.backdropLabel}>PAGE SURFACE</div>
                                </div>
                                <div className={styles.previewFoot}>
                                    <span>BOOTSTRAP UTILITY</span>
                                    <code>{utilityClasses[level]}</code>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className={styles.levelsSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / FOUR BUILT-IN OPTIONS</p>
                            <h2>Use the smallest shadow that does the job.</h2>
                        </div>
                        <p>
                            The preset differences are subtle on purpose. Use them to organize
                            layers consistently rather than decorating every box.
                        </p>
                    </div>
                    <div className={styles.levelGrid}>
                        {shadowLevels.map((item, index) => (
                            <article className={styles.levelCard} key={item}>
                                <div className={styles.levelStage}>
                                    <div
                                        className={`${styles.levelSample} ${styles[`level${item[0].toUpperCase()}${item.slice(1)}`]}`}
                                    >
                                        <span>
                                            {item === "regular"
                                                ? "SHADOW"
                                                : item === "none"
                                                  ? "FLAT"
                                                  : item.toUpperCase()}
                                        </span>
                                        <b>Surface</b>
                                    </div>
                                </div>
                                <div className={styles.levelCopy}>
                                    <span className={styles.levelNumber}>LEVEL / 0{index + 1}</span>
                                    <h3>
                                        {item === "regular"
                                            ? "Regular"
                                            : item === "sm"
                                              ? "Small"
                                              : item === "lg"
                                                ? "Large"
                                                : "None"}
                                    </h3>
                                    <p>
                                        {item === "none"
                                            ? "Remove the box shadow from an element."
                                            : item === "sm"
                                              ? "A restrained lift for subtle separation."
                                              : item === "lg"
                                                ? "A stronger lift for a prominent overlay."
                                                : "The standard shadow for a raised surface."}
                                    </p>
                                    <code>{utilityClasses[item]}</code>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
                <section className={styles.customSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / WHAT THE VALUES MEAN</p>
                            <h2>A shadow is made of offset, blur, spread, and color.</h2>
                        </div>
                        <p>
                            Bootstrap presets choose values for you. Understanding the parts helps
                            when you need a custom shadow in your own stylesheet.
                        </p>
                    </div>
                    <div className={styles.partsLayout}>
                        <div className={styles.partsVisual}>
                            <div className={styles.partsCard}>
                                <span>SHADOWED CARD</span>
                                <i></i>
                            </div>
                            <div className={styles.partLabel} data-part="offset">
                                Offset
                            </div>
                            <div className={styles.partLabel} data-part="blur">
                                Blur
                            </div>
                            <div className={styles.partLabel} data-part="color">
                                Color / alpha
                            </div>
                        </div>
                        <div className={styles.partsCopy}>
                            <h3>Read a box-shadow declaration</h3>
                            <CodeBlock label="CUSTOM CSS">
                                {"box-shadow: 0 0.5rem 1rem rgb(0 0 0 / 15%);"}
                            </CodeBlock>
                            <ul>
                                <li>
                                    <b>Horizontal offset</b>
                                    <span>The first value moves the shadow left or right.</span>
                                </li>
                                <li>
                                    <b>Vertical offset</b>
                                    <span>The second value moves it up or down.</span>
                                </li>
                                <li>
                                    <b>Blur radius</b>
                                    <span>A larger blur makes the edge softer.</span>
                                </li>
                                <li>
                                    <b>Spread radius</b>
                                    <span>
                                        An optional fourth length grows or shrinks the shadow
                                        outline.
                                    </span>
                                </li>
                                <li>
                                    <b>Color and alpha</b>
                                    <span>Transparency controls how strong the shadow looks.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </section>
                <section className={styles.useCasesSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / PRACTICAL PATTERNS</p>
                            <h2>Use depth to clarify relationships.</h2>
                        </div>
                        <p>
                            Consistent elevation helps people understand which surfaces sit above
                            others.
                        </p>
                    </div>
                    <div className={styles.patternGrid}>
                        <article>
                            <span className={styles.patternIndex}>01 / CARD</span>
                            <div className={styles.patternCard}>
                                <b>Project overview</b>
                                <small>shadow-sm</small>
                            </div>
                            <h3>Subtle card separation</h3>
                            <p>
                                Use a small shadow when a white card needs a gentle boundary on a
                                pale page surface.
                            </p>
                            <code>shadow-sm</code>
                        </article>
                        <article>
                            <span className={styles.patternIndex}>02 / MENU</span>
                            <div className={styles.patternMenu}>
                                <b>Quick actions</b>
                                <span>Edit details</span>
                                <span>Share project</span>
                                <small>shadow</small>
                            </div>
                            <h3>Floating menu surface</h3>
                            <p>
                                Give a menu stronger separation from the content behind it. Also
                                ensure its open state and focus behavior are clear.
                            </p>
                            <code>shadow</code>
                        </article>
                        <article>
                            <span className={styles.patternIndex}>03 / MODAL</span>
                            <div className={styles.patternModal}>
                                <b>Confirm changes?</b>
                                <span>Your update is ready to save.</span>
                                <small>shadow-lg</small>
                            </div>
                            <h3>Prominent overlay</h3>
                            <p>
                                A larger shadow can help a dialog feel above the page, but modal
                                behavior still needs correct focus handling and backdrop treatment.
                            </p>
                            <code>shadow-lg</code>
                        </article>
                    </div>
                </section>
                <section className={styles.codeSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / APPLY A UTILITY</p>
                            <h2>Add a shadow or remove one.</h2>
                        </div>
                        <p>
                            Use the class on the element whose box should cast the shadow. It does
                            not change the element's position.
                        </p>
                    </div>
                    <div className={styles.codeLayout}>
                        <CodeBlock label="HTML">
                            {
                                '<article class="card shadow-sm">\n  <div class="card-body">\n    <h2 class="card-title">Project summary</h2>\n    <p class="card-text">A little separation from the page.</p>\n  </div>\n</article>\n\n<div class="border rounded shadow-none">\n  Keep the border, remove the shadow.\n</div>'
                            }
                        </CodeBlock>
                        <aside className={styles.codeAside}>
                            <span className={styles.asideIcon}>
                                <FiInfo aria-hidden="true" />
                            </span>
                            <h3>Shadows on components are a separate setting</h3>
                            <p>
                                Bootstrap component shadows are disabled by default and can be
                                enabled through <code>$enable-shadows</code>. The shadow utilities
                                let you add or remove a shadow directly on an element.
                            </p>
                            <div>
                                <b>Remember</b>
                                <span>
                                    <FiCheck aria-hidden="true" /> Utilities can be applied
                                    independently
                                </span>
                                <span>
                                    <FiCheck aria-hidden="true" /> Shadow-none removes box-shadow,
                                    not borders
                                </span>
                                <span>
                                    <FiCheck aria-hidden="true" /> A shadow does not guarantee a
                                    higher z-index
                                </span>
                            </div>
                        </aside>
                    </div>
                </section>
                <section className={styles.customizeSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>06 / CUSTOM SHADOWS</p>
                            <h2>Use custom CSS when presets do not fit.</h2>
                        </div>
                        <p>
                            The Bootstrap classes cover four common choices. For a colored, inset,
                            or project-specific shadow, define your own rule and keep it consistent.
                        </p>
                    </div>
                    <div className={styles.customizeGrid}>
                        <div className={styles.customPreview}>
                            <div className={styles.customTile}>
                                <span>INSET SHADOW</span>
                            </div>
                            <div className={styles.customTileColor}>
                                <span>BRAND-TINTED SHADOW</span>
                            </div>
                        </div>
                        <div className={styles.customCode}>
                            <CodeBlock label="CUSTOM CSS">
                                {
                                    ".inset-panel {\n  box-shadow: inset 0 2px 5px rgb(0 0 0 / 12%);\n}\n\n.brand-card {\n  box-shadow: 0 0.75rem 2rem rgb(12 91 105 / 18%);\n}"
                                }
                            </CodeBlock>
                            <p>
                                Use a subtle alpha so the shadow supports the boundary instead of
                                competing with the content.
                            </p>
                        </div>
                    </div>
                </section>
                <section className={styles.accessSection}>
                    <div className={styles.accessHeading}>
                        <span>
                            <FiInfo aria-hidden="true" />
                        </span>
                        <div>
                            <p className={styles.eyebrow}>ACCESSIBILITY AND USABILITY</p>
                            <h2>Do not rely on shadow alone to show state.</h2>
                        </div>
                    </div>
                    <div className={styles.accessGrid}>
                        <p>
                            Shadows can disappear in high contrast modes, on low-quality displays,
                            or against a similar background. Use a border, label, icon, or visible
                            focus indicator when users need to identify an edge or interactive
                            state.
                        </p>
                        <ul>
                            <li>
                                <FiCheck aria-hidden="true" /> Keep keyboard focus visible with a
                                focus outline.
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Use borders when a control boundary
                                must remain obvious.
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Avoid clipping shadows inside
                                overflow-hidden ancestors.
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Keep elevation levels consistent
                                across related components.
                            </li>
                        </ul>
                    </div>
                </section>
                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>07 / PRACTICE</p>
                            <h2>Exercises with answers.</h2>
                        </div>
                        <p>Answer first, then expand each item to check the reasoning.</p>
                    </div>
                    <div className={styles.exerciseList}>
                        <details>
                            <summary>
                                <span>01</span>
                                <b>Which class removes an existing box shadow?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> <code>shadow-none</code>. It sets
                                box-shadow to none. A border and other styles remain unchanged.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>02</span>
                                <b>Which class adds Bootstrap's smallest preset shadow?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> <code>shadow-sm</code>. Use it for light
                                separation between a card and its surrounding surface.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>03</span>
                                <b>
                                    Does adding shadow-lg make an element appear above everything?
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> No. Box shadow affects the visual edge
                                only. Stacking order is controlled separately, for example with
                                z-index and stacking contexts.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>04</span>
                                <b>What is a good choice for an inset shadow or colored shadow?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> Write a custom <code>box-shadow</code> rule
                                in your stylesheet. Bootstrap's built-in utilities provide none,
                                small, regular, and large presets.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>05</span>
                                <b>Why might a card shadow be cut off at its edge?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> An ancestor may clip overflow, for example
                                with <code>overflow-hidden</code>. Check the parent containers or
                                add space around the shadow.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>06</span>
                                <b>Is a shadow enough to show keyboard focus?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> No. Use a visible focus indicator such as
                                an outline. A shadow can support the design, but it should not be
                                the only signal.
                            </p>
                        </details>
                    </div>
                </section>
                <section className={styles.challengeSection}>
                    <div className={styles.challengeIntro}>
                        <p className={styles.eyebrow}>08 / MINI CHALLENGE</p>
                        <h2>Give a dialog clear elevation and focus.</h2>
                        <p>
                            Make a confirmation dialog visually separate from the page. Add a large
                            shadow, preserve a visible border, and provide a clear keyboard focus
                            style for its primary button.
                        </p>
                        <div className={styles.challengePreview}>
                            <div className={styles.dialogPreview}>
                                <span>CONFIRM ACTION</span>
                                <b>Save these changes?</b>
                                <small>Your profile will use the new settings.</small>
                                <button type="button">Save changes</button>
                            </div>
                        </div>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <CodeBlock label="CHALLENGE ANSWER">
                            {
                                '<section class="dialog-panel shadow-lg" aria-labelledby="dialog-title">\n  <h2 id="dialog-title">Save these changes?</h2>\n  <p>Your profile will use the new settings.</p>\n  <button class="btn btn-primary">Save changes</button>\n</section>\n\n.dialog-panel {\n  border: 1px solid #d9dce2;\n}\n\n.dialog-panel button:focus-visible {\n  outline: 3px solid #1c6a78;\n  outline-offset: 3px;\n}'
                            }
                        </CodeBlock>
                        <p>
                            <FiCheck aria-hidden="true" /> The shadow signals elevation, the border
                            defines the panel, and the outline makes keyboard focus visible.
                        </p>
                    </div>
                </section>
                <section className={styles.recapSection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Use elevation with restraint and a clear purpose.</h2>
                    </div>
                    <div className={styles.recapGrid}>
                        <span>
                            <b>shadow-none</b>
                            <small>remove shadow</small>
                        </span>
                        <span>
                            <b>shadow-sm</b>
                            <small>subtle lift</small>
                        </span>
                        <span>
                            <b>shadow</b>
                            <small>regular lift</small>
                        </span>
                        <span>
                            <b>shadow-lg</b>
                            <small>strong lift</small>
                        </span>
                        <span>
                            <b>custom</b>
                            <small>inset or tinted</small>
                        </span>
                    </div>
                </section>
                <nav className={styles.topicNavigation} aria-label="Utilities topic navigation">
                    <NavLink to="/utilities/position">
                        <FiArrowLeft aria-hidden="true" />
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>Position</b>
                        </span>
                    </NavLink>
                    <NavLink to="/utilities/sizing">
                        <span>
                            <small>NEXT TOPIC</small>
                            <b>Sizing</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default ShadowsPage;
