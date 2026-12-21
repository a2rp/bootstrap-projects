import { useState } from "react";
import {
    FiAlertTriangle,
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiEye,
    FiExternalLink,
    FiInfo,
    FiLayers,
    FiSliders,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const levels = [0, 25, 50, 75, 100];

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

const OpacityPage = () => {
    const [opacity, setOpacity] = useState(75);
    const [target, setTarget] = useState("whole");
    const utility = `opacity-${opacity}`;

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/utilities">Utilities</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Opacity</span>
                </nav>
                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiEye aria-hidden="true" /> UTILITIES / OPACITY
                        </p>
                        <h1>Control transparency without hiding the lesson.</h1>
                        <p className={styles.heroText}>
                            Bootstrap opacity utilities set how visible an element is. See the five
                            built-in levels, learn what gets faded along with the element, and
                            choose a better way when content should truly be hidden.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#opacity-playground">
                                Try the opacity controls <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/utilities/opacity/"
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
                                <i /> ELEMENT / OPACITY / CONTEXT
                            </span>
                            <FiLayers aria-hidden="true" />
                        </div>
                        <div className={styles.layerStage}>
                            <div className={styles.backdropGrid}></div>
                            <div className={styles.sampleCard}>
                                <span>PREVIEW CARD</span>
                                <b>Opacity changes the whole element</b>
                                <small>Text, icons, border, and background fade together.</small>
                            </div>
                        </div>
                        <div className={styles.visualFoot}>
                            <span>UTILITY EXAMPLE</span>
                            <b>opacity-75</b>
                        </div>
                    </div>
                </header>
                <section className={styles.introSection}>
                    <div>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Opacity is the transparency of the entire element.</h2>
                    </div>
                    <p className={styles.introText}>
                        An opacity value from 0 to 1 controls how much of an element shows through.
                        Bootstrap provides five ready-made classes: 0, 25, 50, 75, and 100. A value
                        of 100 is fully opaque. A value of 0 is transparent, but the element still
                        exists in the page.
                    </p>
                </section>
                <section className={styles.playgroundSection} id="opacity-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / INTERACTIVE OPACITY PLAYGROUND</p>
                            <h2>Choose a level and inspect the result.</h2>
                        </div>
                        <p>
                            Use the select control to apply one of Bootstrap's built-in opacity
                            values to a sample interface element.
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
                                <span>Opacity level</span>
                                <select
                                    value={opacity}
                                    onChange={(event) => setOpacity(Number(event.target.value))}
                                >
                                    {levels.map((level) => (
                                        <option key={level} value={level}>
                                            {level}%
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <label className={styles.selectControl}>
                                <span>Fade which layer?</span>
                                <select
                                    value={target}
                                    onChange={(event) => setTarget(event.target.value)}
                                >
                                    <option value="whole">Whole card</option>
                                    <option value="background">Background only</option>
                                </select>
                            </label>
                            <p className={styles.controlHint}>
                                <FiInfo aria-hidden="true" /> Background-only transparency is a
                                different technique. Compare both previews to see why it can
                                preserve readable text.
                            </p>
                        </div>
                        <div className={styles.previewColumn}>
                            <div className={styles.previewHeader}>
                                <span>LIVE PREVIEW</span>
                                <span>{opacity}% OPACITY</span>
                            </div>
                            <div className={styles.previewSurface}>
                                <div className={styles.previewMeta}>
                                    <span>NOTICE CARD</span>
                                    <span>
                                        Faded:{" "}
                                        {target === "whole" ? "all content" : "background only"}
                                    </span>
                                </div>
                                <div className={styles.previewStage}>
                                    <div className={styles.previewBackdrop}></div>
                                    <div
                                        className={`${styles.noticeCard} ${target === "background" ? styles.backgroundOnly : ""}`}
                                        style={
                                            target === "whole"
                                                ? { opacity: opacity / 100 }
                                                : { "--surface-alpha": opacity / 100 }
                                        }
                                    >
                                        <span className={styles.noticeIcon}>
                                            <FiCheck aria-hidden="true" />
                                        </span>
                                        <div>
                                            <b>Your settings are saved</b>
                                            <p>Come back any time to update your preferences.</p>
                                        </div>
                                        <button type="button" aria-label="Dismiss sample notice">
                                            ×
                                        </button>
                                    </div>
                                </div>
                                <div className={styles.previewFoot}>
                                    <span>BOOTSTRAP UTILITY</span>
                                    <code>{utility}</code>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className={styles.scaleSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / BUILT-IN VALUES</p>
                            <h2>Five classes, from invisible to fully solid.</h2>
                        </div>
                        <p>
                            Every percentage maps to a decimal CSS opacity value. For example, 25%
                            becomes 0.25.
                        </p>
                    </div>
                    <div className={styles.scaleGrid}>
                        {levels.map((level) => (
                            <article className={styles.scaleCard} key={level}>
                                <div className={styles.scaleTile} style={{ opacity: level / 100 }}>
                                    <span>VISIBLE</span>
                                    <b>{level}%</b>
                                </div>
                                <div className={styles.scaleCopy}>
                                    <h3>{level}%</h3>
                                    <p>
                                        {level === 0
                                            ? "Transparent, but still takes up space."
                                            : level === 100
                                              ? "Fully opaque, with no transparency."
                                              : `${level}% opaque. The surface behind it shows through.`}
                                    </p>
                                    <code>opacity-{level}</code>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
                <section className={styles.explainSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / WHAT GETS FADED</p>
                            <h2>Opacity affects descendants too.</h2>
                        </div>
                        <p>
                            Opacity is applied to the rendered element as a group. Child text and
                            icons do not keep their original strength when the parent fades.
                        </p>
                    </div>
                    <div className={styles.compareGrid}>
                        <article className={styles.compareCard}>
                            <div className={styles.compareTop}>
                                <span>WHOLE ELEMENT</span>
                                <code>opacity-50</code>
                            </div>
                            <div className={styles.compareSurface}>
                                <div className={styles.wholeSample}>
                                    <b>Important label</b>
                                    <p>Text fades with the card surface and icon.</p>
                                    <span>
                                        <FiCheck aria-hidden="true" /> Saved
                                    </span>
                                </div>
                            </div>
                            <p>
                                Useful when the entire object should appear subdued, such as a
                                disabled-looking decorative preview.
                            </p>
                        </article>
                        <article className={styles.compareCard}>
                            <div className={styles.compareTop}>
                                <span>BACKGROUND COLOR ONLY</span>
                                <code>rgba(..., .5)</code>
                            </div>
                            <div className={styles.compareSurface}>
                                <div className={styles.alphaSample}>
                                    <b>Important label</b>
                                    <p>Text stays solid while only the surface is transparent.</p>
                                    <span>
                                        <FiCheck aria-hidden="true" /> Saved
                                    </span>
                                </div>
                            </div>
                            <p>
                                Prefer an alpha color or a dedicated background layer when text must
                                remain clear over a translucent surface.
                            </p>
                        </article>
                    </div>
                </section>
                <section className={styles.codeSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / APPLY A UTILITY</p>
                            <h2>Add the class directly to an element.</h2>
                        </div>
                        <p>
                            Choose the closest built-in step. The utility changes the CSS{" "}
                            <code>opacity</code> property for that element.
                        </p>
                    </div>
                    <div className={styles.codeLayout}>
                        <CodeBlock label="HTML">
                            {
                                '<div class="opacity-75">\n  This whole element is 75% opaque.\n</div>\n\n<img src="team-photo.jpg" class="opacity-50" alt="The design team reviewing a sketch">'
                            }
                        </CodeBlock>
                        <aside className={styles.codeAside}>
                            <span className={styles.asideIcon}>
                                <FiInfo aria-hidden="true" />
                            </span>
                            <h3>Use opacity for a visual state</h3>
                            <p>
                                It works on text, images, icons, and containers. It does not remove
                                an element from the document or disable its behavior.
                            </p>
                            <div>
                                <b>Before using it, ask</b>
                                <span>
                                    <FiCheck aria-hidden="true" /> Should the element still occupy
                                    space?
                                </span>
                                <span>
                                    <FiCheck aria-hidden="true" /> Should its text fade as well?
                                </span>
                                <span>
                                    <FiCheck aria-hidden="true" /> Can users still interact with it?
                                </span>
                            </div>
                        </aside>
                    </div>
                </section>
                <section className={styles.useCasesSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / GOOD USE CASES</p>
                            <h2>Use transparency to express a state.</h2>
                        </div>
                        <p>
                            Opacity is a visual treatment. Pair it with the actual behavior and
                            state of your interface.
                        </p>
                    </div>
                    <div className={styles.useCaseGrid}>
                        <article>
                            <span className={styles.caseNumber}>01</span>
                            <h3>Decorative overlay</h3>
                            <p>
                                Reduce the opacity of a decorative texture or background
                                illustration so it supports, rather than competes with, the content.
                            </p>
                            <code>opacity-25</code>
                        </article>
                        <article>
                            <span className={styles.caseNumber}>02</span>
                            <h3>Muted image preview</h3>
                            <p>
                                Show an image as a subdued preview when the full detail is available
                                elsewhere. Keep important details and alternative text in mind.
                            </p>
                            <code>opacity-75</code>
                        </article>
                        <article>
                            <span className={styles.caseNumber}>03</span>
                            <h3>Transition state</h3>
                            <p>
                                Use a visual fade as one part of a transition. Add the state change
                                and animation deliberately, and respect reduced-motion preferences.
                            </p>
                            <code>opacity-0</code>
                        </article>
                    </div>
                </section>
                <section className={styles.cautionSection}>
                    <div className={styles.cautionHeading}>
                        <span>
                            <FiAlertTriangle aria-hidden="true" />
                        </span>
                        <div>
                            <p className={styles.eyebrow}>IMPORTANT DISTINCTION</p>
                            <h2>Opacity zero does not hide or disable an element.</h2>
                        </div>
                    </div>
                    <div className={styles.cautionGrid}>
                        <p>
                            An element with <code>opacity-0</code> can still take up layout space,
                            receive pointer events, and remain keyboard-focusable. It may still be
                            present to assistive technology. Do not use opacity alone to represent a
                            disabled control or to hide an interactive item.
                        </p>
                        <ul>
                            <li>
                                <b>Need it removed from layout?</b>
                                <span>
                                    Use a display utility such as <code>d-none</code>.
                                </span>
                            </li>
                            <li>
                                <b>Need it hidden but space retained?</b>
                                <span>
                                    Use a visibility utility such as <code>invisible</code>.
                                </span>
                            </li>
                            <li>
                                <b>Need it unavailable to interaction?</b>
                                <span>
                                    Change its behavior and semantics, for example the disabled
                                    state on a button.
                                </span>
                            </li>
                        </ul>
                    </div>
                </section>
                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>06 / PRACTICE</p>
                            <h2>Exercises with answers.</h2>
                        </div>
                        <p>
                            Try answering first, then expand each answer to check your
                            understanding.
                        </p>
                    </div>
                    <div className={styles.exerciseList}>
                        <details>
                            <summary>
                                <span>01</span>
                                <b>Which class makes an element fully opaque?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> <code>opacity-100</code>. It maps to CSS
                                opacity 1, so the element is not transparent.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>02</span>
                                <b>What is the decimal CSS opacity for the 25% utility?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> 0.25. Bootstrap's <code>opacity-25</code>{" "}
                                utility sets opacity to one quarter.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>03</span>
                                <b>
                                    If a card gets opacity-50, will its child text stay fully
                                    opaque?
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> No. The element and its descendants are
                                composited together, so child text, icons, and borders appear faded
                                too.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>04</span>
                                <b>Can users still focus and click a button with opacity-0?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> Yes. Opacity changes appearance only. It
                                does not remove the button from layout, pointer interaction,
                                keyboard navigation, or the accessibility tree.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>05</span>
                                <b>
                                    You want a translucent panel but fully readable text. What is a
                                    better approach?
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> Apply alpha transparency to the background
                                color or use a separate background layer. Keep the text in a fully
                                opaque foreground layer.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>06</span>
                                <b>Does Bootstrap provide an opacity-60 class by default?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> No. The built-in values are 0, 25, 50, 75,
                                and 100. Use custom CSS or customize the Sass utilities API if you
                                need another step.
                            </p>
                        </details>
                    </div>
                </section>
                <section className={styles.challengeSection}>
                    <div className={styles.challengeIntro}>
                        <p className={styles.eyebrow}>07 / MINI CHALLENGE</p>
                        <h2>Make an unavailable card look muted safely.</h2>
                        <p>
                            A card should look subdued, but its title and reason should stay
                            readable. The action must not work while unavailable. Avoid fading all
                            content together.
                        </p>
                        <div className={styles.challengePreview}>
                            <div className={styles.challengeSurface}>
                                <span>PLAN STATUS</span>
                                <b>Not available yet</b>
                                <small>Available after your account is verified.</small>
                                <button type="button" disabled>
                                    Continue
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <CodeBlock label="CHALLENGE ANSWER">
                            {
                                '<article class="card border-secondary-subtle">\n  <div class="card-body">\n    <h2 class="card-title">Not available yet</h2>\n    <p class="card-text">Available after verification.</p>\n    <button class="btn btn-secondary" disabled>Continue</button>\n  </div>\n</article>\n\n<div class="opacity-25" aria-hidden="true">\n  <img src="decoration.svg" alt="">\n</div>'
                            }
                        </CodeBlock>
                        <p>
                            <FiCheck aria-hidden="true" /> Use a real disabled state for the
                            unavailable action. Fade only decorative art, not the readable
                            explanation or control label.
                        </p>
                    </div>
                </section>
                <section className={styles.recapSection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Fade appearance, then verify behavior.</h2>
                    </div>
                    <div className={styles.recapGrid}>
                        <span>
                            <b>opacity-0</b>
                            <small>transparent</small>
                        </span>
                        <span>
                            <b>opacity-25</b>
                            <small>very faint</small>
                        </span>
                        <span>
                            <b>opacity-50</b>
                            <small>half opaque</small>
                        </span>
                        <span>
                            <b>opacity-75</b>
                            <small>mostly opaque</small>
                        </span>
                        <span>
                            <b>opacity-100</b>
                            <small>fully opaque</small>
                        </span>
                    </div>
                </section>
                <nav className={styles.topicNavigation} aria-label="Utilities topic navigation">
                    <NavLink to="/utilities/object-fit">
                        <FiArrowLeft aria-hidden="true" />
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>Object fit</b>
                        </span>
                    </NavLink>
                    <NavLink to="/utilities/overflow">
                        <span>
                            <small>NEXT TOPIC</small>
                            <b>Overflow</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default OpacityPage;
