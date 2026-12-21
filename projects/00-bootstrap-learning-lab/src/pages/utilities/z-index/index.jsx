import { useState } from "react";
import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiExternalLink,
    FiInfo,
    FiLayers,
    FiSliders,
    FiX,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const zLevels = [
    { name: "z-n1", value: -1 },
    { name: "z-0", value: 0 },
    { name: "z-1", value: 1 },
    { name: "z-2", value: 2 },
    { name: "z-3", value: 3 },
];

const componentLayers = [
    ["Dropdown", "1000"],
    ["Sticky", "1020"],
    ["Fixed", "1030"],
    ["Offcanvas backdrop", "1040"],
    ["Offcanvas", "1045"],
    ["Modal backdrop", "1050"],
    ["Modal", "1055"],
    ["Popover", "1070"],
    ["Tooltip", "1080"],
    ["Toast", "1090"],
];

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

const ZIndexPage = () => {
    const [level, setLevel] = useState("2");
    const zValue = Number(level);
    const selectedUtility = `z-${zValue < 0 ? "n1" : zValue}`;

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/utilities">Utilities</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Z-index</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> UTILITIES / Z-INDEX
                        </p>
                        <h1>Decide what sits on top.</h1>
                        <p className={styles.heroText}>
                            Z-index controls the stacking order of overlapping elements. Learn
                            Bootstrap's low-level z-index utilities, the positioning requirement,
                            and why component overlays use a separate high-level scale.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#z-index-playground">
                                Try the layer controls <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/utilities/z-index/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official Bootstrap guide <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="Stacked sheets representing z-index levels"
                    >
                        <div className={styles.visualTop}>
                            <span>
                                <i /> STACK ORDER / LAYERS / CONTEXT
                            </span>
                            <FiLayers aria-hidden="true" />
                        </div>
                        <div className={styles.heroStage}>
                            <div className={styles.paperStack}>
                                <div>
                                    <small>z-1</small>
                                    <span>CONTENT</span>
                                </div>
                                <div>
                                    <small>z-2</small>
                                    <span>CALLOUT</span>
                                </div>
                                <div>
                                    <small>z-3</small>
                                    <span>FRONT</span>
                                </div>
                            </div>
                            <div className={styles.stackAxis}>
                                <i></i>
                                <span>FRONT</span>
                                <b>↑</b>
                                <span>BACK</span>
                            </div>
                        </div>
                        <div className={styles.visualFoot}>
                            <span>LOW-LEVEL UTILITY RANGE</span>
                            <b>-1 to 3</b>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>Stack order only matters when boxes overlap.</h2>
                    </div>
                    <p className={styles.introText}>
                        The CSS <code>z-index</code> property orders overlapping boxes along an
                        imaginary front-to-back axis. A higher number is painted in front of a lower
                        number when both elements compete in the same stacking context. Bootstrap
                        provides a small utility scale for local overlap and separate component
                        layers for overlays such as dropdowns, modals, and tooltips.
                    </p>
                </section>

                <section className={styles.playgroundSection} id="z-index-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / INTERACTIVE STACK</p>
                            <h2>Change one layer and watch it move forward.</h2>
                        </div>
                        <p>
                            Choose a low-level z-index value for the coral card. The demo elements
                            are positioned, so z-index can order them.
                        </p>
                    </div>
                    <div className={styles.playground}>
                        <div className={styles.controls}>
                            <div className={styles.controlHeading}>
                                <FiSliders aria-hidden="true" />
                                <b>Layer control</b>
                                <span>LIVE</span>
                            </div>
                            <label className={styles.selectControl}>
                                <span>Coral card z-index</span>
                                <select
                                    value={level}
                                    onChange={(event) => setLevel(event.target.value)}
                                >
                                    {zLevels.map((item) => (
                                        <option value={item.value} key={item.name}>
                                            {item.name} ({item.value})
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <div className={styles.utilityReadout}>
                                <span>UTILITY CLASS</span>
                                <code>{selectedUtility}</code>
                                <small>z-index: {zValue}</small>
                            </div>
                            <p className={styles.controlHint}>
                                <FiInfo aria-hidden="true" /> Each overlapping card also uses
                                position: absolute. The parent creates the local stacking context.
                            </p>
                        </div>
                        <div className={styles.previewColumn}>
                            <div className={styles.previewHeader}>
                                <span>POSITIONED ELEMENTS</span>
                                <span>CORAL CARD: {selectedUtility.toUpperCase()}</span>
                            </div>
                            <div className={styles.stackPlayground}>
                                <div className={styles.stackCardBack}>
                                    <small>z-1</small>
                                    <b>Back card</b>
                                    <span>position: absolute</span>
                                </div>
                                <div className={styles.stackCardBlue}>
                                    <small>z-1</small>
                                    <b>Blue card</b>
                                    <span>position: absolute</span>
                                </div>
                                <div className={styles.stackCardCoral} style={{ zIndex: zValue }}>
                                    <small>{selectedUtility}</small>
                                    <b>Coral card</b>
                                    <span>position: absolute</span>
                                </div>
                                <div className={styles.stackCardFront}>
                                    <small>z-3</small>
                                    <b>Front card</b>
                                    <span>position: absolute</span>
                                </div>
                                <div className={styles.playgroundCaption}>
                                    Same stacking context, same positioned parent
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className={styles.scaleSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / LOW-LEVEL SCALE</p>
                            <h2>Five small values for local layering.</h2>
                        </div>
                        <p>
                            The default scale ranges from negative one through three. Bootstrap
                            describes these as low-level utilities for overlapping parts of a
                            layout, not as a universal overlay manager.
                        </p>
                    </div>
                    <div className={styles.scaleGrid}>
                        {zLevels.map((item, index) => (
                            <article className={styles.scaleCard} key={item.name}>
                                <div className={styles.scaleNumber}>
                                    {item.value < 0 ? "-1" : item.value}
                                </div>
                                <div>
                                    <code>{item.name}</code>
                                    <span>z-index: {item.value}</span>
                                </div>
                                <small>LEVEL 0{index + 1}</small>
                            </article>
                        ))}
                    </div>
                    <div className={styles.scaleFoot}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            These utility classes require a position value other than{" "}
                            <code>static</code>. Pair them with a position utility or a project CSS
                            position rule.
                        </p>
                    </div>
                    <CodeBlock label="POSITION PLUS STACK LEVEL">
                        {
                            '<div class="position-relative">\n  <div class="position-absolute z-3">Front layer</div>\n  <div class="position-absolute z-1">Back layer</div>\n</div>'
                        }
                    </CodeBlock>
                </section>

                <section className={styles.positionSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / POSITION IS A PREREQUISITE</p>
                            <h2>For ordinary elements, position comes before z-index.</h2>
                        </div>
                        <p>
                            A z-index number by itself does not move an element. For normal block
                            boxes, set a non-static position before changing stack order. First
                            decide how the element belongs in the layout, then order it where it
                            overlaps.
                        </p>
                    </div>
                    <div className={styles.positionCompare}>
                        <article>
                            <div className={styles.positionVisual}>
                                <span>STATIC ELEMENT</span>
                                <div className={styles.staticBlock}>
                                    <b>z-3 label</b>
                                    <small>Normal document flow</small>
                                </div>
                            </div>
                            <div>
                                <code>position: static</code>
                                <h3>Position is still static</h3>
                                <p>
                                    The z-index utility has no intended stacking effect here. The
                                    element follows normal flow.
                                </p>
                            </div>
                        </article>
                        <article>
                            <div className={styles.positionVisual}>
                                <span>POSITIONED ELEMENT</span>
                                <div className={styles.positionedBlock}>
                                    <b>position-relative z-3</b>
                                    <small>Eligible for z-index</small>
                                </div>
                            </div>
                            <div>
                                <code>position: relative</code>
                                <h3>Position is non-static</h3>
                                <p>
                                    Relative, absolute, fixed, or sticky positioning can make
                                    z-index participate as expected.
                                </p>
                            </div>
                        </article>
                    </div>
                    <p className={styles.note}>
                        <FiInfo aria-hidden="true" /> Flex and grid items can also accept z-index
                        without being positioned in current CSS behavior. Bootstrap's utility
                        documentation still teaches pairing its low-level classes with a non-static
                        position, which is the clearest beginner rule.
                    </p>
                </section>

                <section className={styles.contextSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / STACKING CONTEXT</p>
                            <h2>A huge number cannot escape its parent's layer.</h2>
                        </div>
                        <p>
                            Stacking contexts are independent paint groups. A child with z-index
                            9999 still remains inside its parent context, so another context can
                            paint above the entire group.
                        </p>
                    </div>
                    <div className={styles.contextDemo}>
                        <div className={styles.contextParent}>
                            <span>PARENT CONTEXT A / z-index 1</span>
                            <div className={styles.contextChild}>
                                <b>Child z-index 9999</b>
                                <small>Very high inside its parent only</small>
                            </div>
                        </div>
                        <div className={styles.contextOther}>
                            <span>CONTEXT B / z-index 2</span>
                            <b>This whole context is in front</b>
                        </div>
                        <div className={styles.contextLegend}>
                            <i></i>
                            <span>Compare parent contexts first, then their children.</span>
                        </div>
                    </div>
                    <div className={styles.contextCauses}>
                        <b>Common ways a stacking context is created</b>
                        <span>
                            <code>position</code> with a non-auto z-index
                        </span>
                        <span>
                            <code>transform</code> other than none
                        </span>
                        <span>
                            <code>opacity</code> below 1
                        </span>
                        <span>
                            <code>isolation: isolate</code>
                        </span>
                    </div>
                    <CodeBlock label="DEBUG THE PARENT FIRST">
                        {
                            "/* Child can only stack within this parent group */\n.parent {\n  position: relative;\n  z-index: 1;\n  transform: translateZ(0);\n}\n\n.child {\n  position: absolute;\n  z-index: 9999;\n}"
                        }
                    </CodeBlock>
                </section>

                <section className={styles.layersSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / BOOTSTRAP COMPONENT LAYERS</p>
                            <h2>Overlays use a coordinated high-level scale.</h2>
                        </div>
                        <p>
                            Dropdowns, sticky and fixed navigation, backdrops, modals, popovers,
                            tooltips, and toasts use their own Sass z-index values. The scale helps
                            components stack predictably together.
                        </p>
                    </div>
                    <div className={styles.layerVisual}>
                        <div className={styles.layerTrack}>
                            <span>PAGE CONTENT</span>
                            {componentLayers.map(([label, value], index) => (
                                <div
                                    className={styles.layerRow}
                                    key={label}
                                    style={{ width: `${100 - index * 5}%` }}
                                >
                                    <b>{label}</b>
                                    <code>{value}</code>
                                </div>
                            ))}
                        </div>
                        <div className={styles.layerInfo}>
                            <FiLayers aria-hidden="true" />
                            <p>
                                Bootstrap intentionally uses high values for overlay components. The
                                values are relative conventions within the system, not a universal
                                ranking that can override every stacking context.
                            </p>
                        </div>
                    </div>
                    <div className={styles.componentTable}>
                        <div className={styles.componentHeader}>
                            <span>COMPONENT LAYER</span>
                            <span>DEFAULT VALUE</span>
                            <span>ROLE</span>
                        </div>
                        {componentLayers.map(([label, value]) => (
                            <div key={label}>
                                <b>{label}</b>
                                <code>{value}</code>
                                <span>
                                    {label.toLowerCase().includes("backdrop")
                                        ? "Dim or cover the page behind an overlay"
                                        : label === "Sticky" || label === "Fixed"
                                          ? "Keep navigation above normal page content"
                                          : "Appear above lower interface layers"}
                                </span>
                            </div>
                        ))}
                    </div>
                    <p className={styles.note}>
                        <FiInfo aria-hidden="true" /> Avoid casually changing one component's Sass
                        z-index. If you customize the layer system, review the related values
                        together so menus, backdrops, and dialogs keep their intended order.
                    </p>
                </section>

                <section className={styles.overlaySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>06 / OVERLAY ORDER</p>
                            <h2>Backdrop behind dialog, dialog above backdrop.</h2>
                        </div>
                        <p>
                            A modal is a small layer system: the backdrop dims the page, the dialog
                            sits above it, and the close control remains inside the dialog. The
                            right parent context matters as much as the numeric values.
                        </p>
                    </div>
                    <div className={styles.modalDemo}>
                        <div className={styles.modalPage}>
                            <div className={styles.mockNav}>
                                <b>Account settings</b>
                                <span>Profile</span>
                                <span>Security</span>
                                <span>Billing</span>
                            </div>
                            <div className={styles.mockContent}>
                                <h3>Update your profile</h3>
                                <p>Manage the details and preferences for your account.</p>
                                <div></div>
                                <div></div>
                            </div>
                            <div className={styles.backdropLayer}></div>
                            <div className={styles.modalLayer}>
                                <button type="button" aria-label="Decorative close control">
                                    <FiX aria-hidden="true" />
                                </button>
                                <small>CONFIRM ACTION</small>
                                <b>Save these changes?</b>
                                <p>
                                    Your updated profile information will be visible to your team.
                                </p>
                                <div>
                                    <span>Cancel</span>
                                    <strong>Save changes</strong>
                                </div>
                            </div>
                        </div>
                        <div className={styles.modalKey}>
                            <span>
                                <i className={styles.keyBackdrop}></i>Backdrop
                            </span>
                            <code>1050</code>
                            <span>
                                <i className={styles.keyModal}></i>Modal
                            </span>
                            <code>1055</code>
                        </div>
                    </div>
                </section>

                <section className={styles.practiceSection}>
                    <div className={styles.practiceHeading}>
                        <div>
                            <p className={styles.eyebrow}>07 / PRACTICE</p>
                            <h2>Exercises with answers.</h2>
                        </div>
                        <p>
                            Think about position and parent contexts, not only the size of the
                            number.
                        </p>
                    </div>
                    <div className={styles.exerciseList}>
                        <details>
                            <summary>
                                <span>01</span>
                                <b>
                                    What is the default range of Bootstrap's low-level z-index
                                    utilities?
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> <code>z-n1</code>, <code>z-0</code>,{" "}
                                <code>z-1</code>, <code>z-2</code>, and <code>z-3</code>, which map
                                to -1 through 3.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>02</span>
                                <b>
                                    Why might <code>z-3</code> appear to do nothing?
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> The element may still have static
                                positioning, may not overlap another element, or may be in a lower
                                stacking context than the element covering it.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>03</span>
                                <b>
                                    Can a child with z-index 9999 always appear above every modal?
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> No. It cannot escape its ancestor stacking
                                context. Compare the parent contexts first.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>04</span>
                                <b>What should usually be behind a modal dialog?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> The backdrop should be behind the modal.
                                Bootstrap's default scale places the modal backdrop at 1050 and the
                                modal at 1055.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>05</span>
                                <b>Should you set every custom card to z-index 99999?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> No. Use a small local scale for overlapping
                                content, and reserve high coordinated layers for real overlays. Huge
                                arbitrary values make conflicts harder to debug.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>06</span>
                                <b>
                                    Name two CSS properties besides z-index that can create a
                                    stacking context.
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> A transform other than none, opacity below
                                1, and isolation: isolate are examples. A positioned element with a
                                non-auto z-index can also create one.
                            </p>
                        </details>
                    </div>
                </section>

                <section className={styles.challengeSection}>
                    <div className={styles.challengeIntro}>
                        <p className={styles.eyebrow}>08 / MINI CHALLENGE</p>
                        <h2>Layer a help badge over a profile card.</h2>
                        <p>
                            Place a small badge near the card's top edge. Keep it above the card
                            content, but don't let it cover the page navigation or a modal.
                        </p>
                        <div className={styles.challengePreview}>
                            <div className={styles.profileMock}>
                                <span>PROFILE CARD</span>
                                <b>Ashish Ranjan</b>
                                <small>Frontend developer</small>
                                <strong>AVAILABLE</strong>
                            </div>
                        </div>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <CodeBlock label="SOLUTION">
                            {
                                '<article class="position-relative">\n  <div class="position-absolute top-0 end-0 z-2">\n    Available\n  </div>\n  <h2>Profile</h2>\n  <p>Card content goes here.</p>\n</article>'
                            }
                        </CodeBlock>
                        <p>
                            <FiCheck aria-hidden="true" /> The card establishes a positioning
                            reference, while z-2 orders the badge locally. The overlay stays within
                            the card's stacking context.
                        </p>
                    </div>
                </section>

                <section className={styles.accessSection}>
                    <div className={styles.accessHeading}>
                        <FiInfo aria-hidden="true" />
                        <div>
                            <p className={styles.eyebrow}>DEBUGGING CHECKLIST</p>
                            <h2>Find the layer that owns the overlap.</h2>
                        </div>
                    </div>
                    <div className={styles.accessGrid}>
                        <p>
                            When an element appears behind the wrong thing, inspect its ancestors
                            and layout before increasing the number. A stacking context can isolate
                            a child from unrelated page layers.
                        </p>
                        <ul>
                            <li>
                                <FiCheck aria-hidden="true" /> Confirm the element is positioned for
                                the utility.
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Confirm the elements actually
                                overlap.
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Compare their nearest stacking
                                contexts.
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Keep component overlay values
                                coordinated.
                            </li>
                        </ul>
                    </div>
                </section>

                <section className={styles.recapSection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Position, context, and layer order work together.</h2>
                    </div>
                    <div className={styles.recapGrid}>
                        <span>
                            <b>z-n1 to z-3</b>
                            <small>low-level local scale</small>
                        </span>
                        <span>
                            <b>position</b>
                            <small>required for the utility</small>
                        </span>
                        <span>
                            <b>stacking context</b>
                            <small>children stay in parent group</small>
                        </span>
                        <span>
                            <b>1050 / 1055</b>
                            <small>modal backdrop / modal</small>
                        </span>
                        <span>
                            <b>small values</b>
                            <small>easier to maintain</small>
                        </span>
                    </div>
                </section>

                <nav className={styles.topicNavigation} aria-label="Utilities topic navigation">
                    <NavLink to="/utilities/visibility">
                        <FiArrowLeft aria-hidden="true" />
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>Visibility</b>
                        </span>
                    </NavLink>
                    <NavLink to="/customize-and-extend/customization-overview">
                        <span>
                            <small>NEXT SECTION</small>
                            <b>Customization overview</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default ZIndexPage;
