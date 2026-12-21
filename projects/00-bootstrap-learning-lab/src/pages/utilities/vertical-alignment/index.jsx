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
    FiStar,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const alignments = ["baseline", "top", "middle", "bottom", "text-top", "text-bottom"];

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

const VerticalAlignmentPage = () => {
    const [alignment, setAlignment] = useState("middle");
    const alignmentClass = `align-${alignment}`;

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/utilities">Utilities</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Vertical alignment</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> UTILITIES / VERTICAL ALIGNMENT
                        </p>
                        <h1>Line up the little things.</h1>
                        <p className={styles.heroText}>
                            Bootstrap vertical-alignment utilities tune inline content and table
                            cells. Learn what baseline, middle, top, and bottom mean, then choose
                            flexbox or grid when you need to align a full block.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#alignment-playground">
                                Try the alignment controls <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/utilities/vertical-align/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official Bootstrap guide <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="Diagram showing text and inline icon aligned on a baseline"
                    >
                        <div className={styles.visualTop}>
                            <span>
                                <i /> INLINE TEXT / ICON / BASELINE
                            </span>
                            <FiLayers aria-hidden="true" />
                        </div>
                        <div className={styles.heroStage}>
                            <div className={styles.baselineDiagram}>
                                <div className={styles.baselineWords}>
                                    <b>Type</b>
                                    <FiStar aria-hidden="true" />
                                    <span>Badge</span>
                                </div>
                                <i></i>
                                <small>SHARED TEXT BASELINE</small>
                            </div>
                            <div className={styles.heroUtility}>
                                <code>align-middle</code>
                                <span>inline-block content</span>
                            </div>
                        </div>
                        <div className={styles.visualFoot}>
                            <span>ELEMENT MUST SUPPORT vertical-align</span>
                            <b>inline / table-cell</b>
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div>
                        <p className={styles.eyebrow}>THE IMPORTANT RULE</p>
                        <h2>Vertical-align is about a line, not a whole layout.</h2>
                    </div>
                    <p className={styles.introText}>
                        The CSS vertical-align property works on inline, inline-block, inline-table,
                        and table-cell elements. It changes how that element sits relative to a line
                        box or table row. It does not vertically center an ordinary block such as a
                        div. Use flexbox or grid alignment for full layout items.
                    </p>
                </section>

                <section className={styles.playgroundSection} id="alignment-playground">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / INTERACTIVE INLINE DEMO</p>
                            <h2>Move an icon relative to the text line.</h2>
                        </div>
                        <p>
                            Pick a vertical alignment and watch the inline icon and badge move. The
                            text baseline stays in place.
                        </p>
                    </div>
                    <div className={styles.playground}>
                        <div className={styles.controls}>
                            <div className={styles.controlHeading}>
                                <FiSliders aria-hidden="true" />
                                <b>Alignment control</b>
                                <span>LIVE</span>
                            </div>
                            <label className={styles.selectControl}>
                                <span>Choose an alignment</span>
                                <select
                                    value={alignment}
                                    onChange={(event) => setAlignment(event.target.value)}
                                >
                                    {alignments.map((value) => (
                                        <option value={value} key={value}>
                                            {value}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <div className={styles.utilityReadout}>
                                <span>UTILITY CLASS</span>
                                <code>{alignmentClass}</code>
                                <small>CSS value: vertical-align: {alignment}</small>
                            </div>
                            <p className={styles.controlHint}>
                                <FiInfo aria-hidden="true" /> The star and badge are inline or
                                inline-block elements, so vertical-align can affect them.
                            </p>
                        </div>
                        <div className={styles.previewColumn}>
                            <div className={styles.previewHeader}>
                                <span>INLINE CONTENT IN ONE LINE</span>
                                <span>SELECTED: {alignment.toUpperCase()}</span>
                            </div>
                            <div className={styles.previewSurface}>
                                <p className={styles.inlineSentence}>
                                    A clear status{" "}
                                    <FiStar
                                        className={styles.liveIcon}
                                        style={{ verticalAlign: alignment }}
                                        aria-hidden="true"
                                    />{" "}
                                    <span
                                        className={styles.liveBadge}
                                        style={{ verticalAlign: alignment }}
                                    >
                                        READY
                                    </span>{" "}
                                    stays aligned with its sentence.
                                </p>
                                <div className={styles.baselineGuide}>
                                    <i></i>
                                    <span>TEXT BASELINE</span>
                                </div>
                                <div className={styles.classLine}>
                                    <span>APPLIED TO ICON AND BADGE</span>
                                    <code>{alignmentClass}</code>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className={styles.valuesSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / SIX ALIGNMENT VALUES</p>
                            <h2>Compare each position against the same line.</h2>
                        </div>
                        <p>
                            These classes map to CSS vertical-align values. Their visible position
                            depends on the surrounding font, line box, and neighboring content.
                        </p>
                    </div>
                    <div className={styles.valueGrid}>
                        {alignments.map((value, index) => (
                            <article className={styles.valueCard} key={value}>
                                <div className={styles.valueTop}>
                                    <code>align-{value}</code>
                                    <span>0{index + 1}</span>
                                </div>
                                <div className={styles.valueLine}>
                                    <b>Baseline</b>
                                    <i></i>
                                    <span style={{ verticalAlign: value }}>{value}</span>
                                </div>
                                <p>
                                    {value === "baseline"
                                        ? "Aligns the element's baseline with the parent's baseline. This is the ordinary text alignment."
                                        : value === "text-top"
                                          ? "Aligns the element with the top of the parent font's content area."
                                          : value === "text-bottom"
                                            ? "Aligns the element with the bottom of the parent font's content area."
                                            : `Aligns the element toward the ${value} of the line box or parent context.`}
                                </p>
                            </article>
                        ))}
                    </div>
                    <CodeBlock label="INLINE ELEMENTS">
                        {
                            '<span class="align-baseline">baseline</span>\n<span class="align-top">top</span>\n<span class="align-middle">middle</span>\n<span class="align-bottom">bottom</span>\n<span class="align-text-top">text top</span>\n<span class="align-text-bottom">text bottom</span>'
                        }
                    </CodeBlock>
                </section>

                <section className={styles.baselineSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / BASELINE AND INLINE ICONS</p>
                            <h2>Use middle for compact text-and-icon combinations.</h2>
                        </div>
                        <p>
                            An icon is often taller or shaped differently from nearby letters. An
                            inline icon with <code>align-middle</code> can look visually centered
                            beside a short label.
                        </p>
                    </div>
                    <div className={styles.iconExamples}>
                        <article>
                            <span>DEFAULT BASELINE</span>
                            <p>
                                Open details <FiArrowRight aria-hidden="true" /> <b>→</b>
                            </p>
                            <small>Icon follows the inline baseline behavior.</small>
                        </article>
                        <article>
                            <span>MIDDLE ALIGNMENT</span>
                            <p>
                                Open details{" "}
                                <FiArrowRight className={styles.middleIcon} aria-hidden="true" />{" "}
                                <b className={styles.middleArrow}>→</b>
                            </p>
                            <small>Align the icon's middle to the parent baseline region.</small>
                        </article>
                        <article>
                            <span>SMALL STATUS BADGE</span>
                            <p>
                                Account <b className={styles.statusBadge}>ACTIVE</b>
                            </p>
                            <small>A badge is inline-block, so the utility can align it.</small>
                        </article>
                    </div>
                    <CodeBlock label="INLINE ICON ALIGNMENT">
                        {
                            '<span>Open details</span>\n<svg class="align-middle" aria-hidden="true">...</svg>\n<span class="badge align-middle">New</span>'
                        }
                    </CodeBlock>
                </section>

                <section className={styles.tableSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / TABLE CELLS</p>
                            <h2>Vertical alignment also works on table-cell content.</h2>
                        </div>
                        <p>
                            Table cells share a row height. Cell alignment utilities position each
                            cell's content toward the top, middle, or bottom of that shared row.
                        </p>
                    </div>
                    <div className={styles.tableFrame}>
                        <table>
                            <caption>Same row height, six vertical alignment examples</caption>
                            <thead>
                                <tr>
                                    <th scope="col">BASELINE</th>
                                    <th scope="col">TOP</th>
                                    <th scope="col">MIDDLE</th>
                                    <th scope="col">BOTTOM</th>
                                    <th scope="col">TEXT TOP</th>
                                    <th scope="col">TEXT BOTTOM</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td style={{ verticalAlign: "baseline" }}>baseline</td>
                                    <td style={{ verticalAlign: "top" }}>top</td>
                                    <td style={{ verticalAlign: "middle" }}>middle</td>
                                    <td style={{ verticalAlign: "bottom" }}>bottom</td>
                                    <td style={{ verticalAlign: "text-top" }}>text-top</td>
                                    <td style={{ verticalAlign: "text-bottom" }}>text-bottom</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <CodeBlock label="TABLE CELL">
                        {
                            '<table class="table">\n  <tbody>\n    <tr>\n      <td class="align-top">Top aligned cell</td>\n      <td class="align-middle">Middle aligned cell</td>\n      <td class="align-bottom">Bottom aligned cell</td>\n    </tr>\n  </tbody>\n</table>'
                        }
                    </CodeBlock>
                </section>

                <section className={styles.limitSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>05 / KNOW THE LIMIT</p>
                            <h2>For block layouts, align the parent.</h2>
                        </div>
                        <p>
                            Adding <code>align-middle</code> to a div usually has no vertical
                            centering effect. The child is a block box, and vertical-align does not
                            position it inside its parent.
                        </p>
                    </div>
                    <div className={styles.limitGrid}>
                        <article>
                            <div className={styles.blockDemo}>
                                <div>
                                    <b>Block element</b>
                                    <span>vertical-align does not center this card</span>
                                </div>
                            </div>
                            <div>
                                <small>THIS IS NOT A VERTICAL ALIGNMENT USE CASE</small>
                                <h3>Ordinary block</h3>
                                <p>
                                    A div remains in the normal block flow. Set the parent to
                                    flexbox or grid and choose an alignment rule there.
                                </p>
                            </div>
                        </article>
                        <article>
                            <div className={styles.flexDemo}>
                                <div>
                                    <b>Centered child</b>
                                    <span>flex parent controls alignment</span>
                                </div>
                            </div>
                            <div>
                                <small>USE FLEXBOX FOR THE LAYOUT</small>
                                <h3>Flex item</h3>
                                <p>
                                    Use <code>align-items-center</code> on a flex container to align
                                    its children on the cross axis. Use{" "}
                                    <code>justify-content-center</code> for the main axis.
                                </p>
                            </div>
                        </article>
                    </div>
                    <CodeBlock label="VERTICAL CENTERING WITH FLEX">
                        {
                            '<div class="d-flex align-items-center" style="min-height: 12rem;">\n  <div>Centered flex item</div>\n</div>'
                        }
                    </CodeBlock>
                </section>

                <section className={styles.comparisonSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>06 / PICK THE RIGHT TOOL</p>
                            <h2>Match the utility to the element type.</h2>
                        </div>
                        <p>
                            When alignment looks wrong, check the element's display type before
                            changing the value. The property only participates on specific element
                            types.
                        </p>
                    </div>
                    <div className={styles.comparisonTable}>
                        <div className={styles.comparisonHeader}>
                            <span>YOU WANT TO ALIGN</span>
                            <span>USE</span>
                            <span>WHY</span>
                        </div>
                        <div>
                            <b>Small inline icon with text</b>
                            <code>align-middle</code>
                            <span>Moves the inline icon against its text line.</span>
                        </div>
                        <div>
                            <b>Content inside a table cell</b>
                            <code>align-top / middle / bottom</code>
                            <span>Table cells support vertical-align directly.</span>
                        </div>
                        <div>
                            <b>Card inside a flex row</b>
                            <code>align-items-center</code>
                            <span>The parent flex container aligns its children.</span>
                        </div>
                        <div>
                            <b>Item inside a CSS grid</b>
                            <code>align-items-center</code>
                            <span>Grid alignment controls the item within its grid area.</span>
                        </div>
                        <div>
                            <b>One child positioned in a flex row</b>
                            <code>align-self-center</code>
                            <span>Overrides the cross-axis alignment for one flex child.</span>
                        </div>
                    </div>
                </section>

                <section className={styles.practiceSection}>
                    <div className={styles.practiceHeading}>
                        <div>
                            <p className={styles.eyebrow}>07 / PRACTICE</p>
                            <h2>Exercises with answers.</h2>
                        </div>
                        <p>Decide what kind of element you're aligning, then choose the class.</p>
                    </div>
                    <div className={styles.exerciseList}>
                        <details>
                            <summary>
                                <span>01</span>
                                <b>
                                    Which class aligns an inline icon with the middle of the nearby
                                    text line?
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> <code>align-middle</code>. Apply it to the
                                inline or inline-block icon itself.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>02</span>
                                <b>
                                    Will <code>align-middle</code> vertically center a div inside a
                                    card?
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> No. A normal block div is not one of the
                                element types affected by vertical-align. Use flexbox or grid on the
                                parent.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>03</span>
                                <b>How can you align text to the top of a table cell?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> Add <code>align-top</code> to the{" "}
                                <code>td</code>. Table cells support vertical alignment utilities.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>04</span>
                                <b>
                                    What does <code>align-baseline</code> line up?
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> It aligns an inline element's baseline with
                                the baseline of its parent text line.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>05</span>
                                <b>Which parent utility can center children vertically in a row?</b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> Make the parent a flex container and use{" "}
                                <code>align-items-center</code> for cross-axis alignment. In a row,
                                that cross axis is vertical.
                            </p>
                        </details>
                        <details>
                            <summary>
                                <span>06</span>
                                <b>
                                    Where does <code>align-text-top</code> position inline content?
                                </b>
                                <FiArrowDown aria-hidden="true" />
                            </summary>
                            <p>
                                <strong>Answer:</strong> It aligns the element with the top of the
                                parent font's content area. It is distinct from aligning to the top
                                of the entire line box.
                            </p>
                        </details>
                    </div>
                </section>

                <section className={styles.challengeSection}>
                    <div className={styles.challengeIntro}>
                        <p className={styles.eyebrow}>08 / MINI CHALLENGE</p>
                        <h2>Align an inline status badge.</h2>
                        <p>
                            Make a sentence with a small badge that sits neatly alongside its text.
                            Then show how to center a separate card using the right layout tool.
                        </p>
                        <div className={styles.challengePreview}>
                            <p>
                                Payment received <b>PAID</b>
                            </p>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>Badge sits in the text line</span>
                            </div>
                        </div>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <CodeBlock label="SOLUTION">
                            {
                                '<p>\n  Payment received\n  <span class="badge align-middle">PAID</span>\n</p>\n\n<div class="d-flex align-items-center">\n  <article>Centered card content</article>\n</div>'
                            }
                        </CodeBlock>
                        <p>
                            <FiCheck aria-hidden="true" /> Use vertical-align for the inline badge
                            and flexbox for the card layout.
                        </p>
                    </div>
                </section>

                <section className={styles.accessSection}>
                    <div className={styles.accessHeading}>
                        <FiInfo aria-hidden="true" />
                        <div>
                            <p className={styles.eyebrow}>QUICK CHECK</p>
                            <h2>Check support, context, and visual balance.</h2>
                        </div>
                    </div>
                    <div className={styles.accessGrid}>
                        <p>
                            The value is only part of the result. Inline alignment depends on font
                            metrics and line height, so inspect it with the actual text size,
                            language, and icon used in the interface.
                        </p>
                        <ul>
                            <li>
                                <FiCheck aria-hidden="true" /> Apply the class to the inline or
                                table-cell element.
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Use flex or grid for full layout
                                alignment.
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Test icons next to text at actual
                                font sizes.
                            </li>
                            <li>
                                <FiCheck aria-hidden="true" /> Preserve enough line height to avoid
                                clipping.
                            </li>
                        </ul>
                    </div>
                </section>

                <section className={styles.recapSection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Align the line item or align the layout.</h2>
                    </div>
                    <div className={styles.recapGrid}>
                        <span>
                            <b>align-baseline</b>
                            <small>match the text baseline</small>
                        </span>
                        <span>
                            <b>align-middle</b>
                            <small>inline middle alignment</small>
                        </span>
                        <span>
                            <b>align-text-top</b>
                            <small>parent font top</small>
                        </span>
                        <span>
                            <b>align-bottom</b>
                            <small>inline or table-cell bottom</small>
                        </span>
                        <span>
                            <b>align-items-center</b>
                            <small>flex or grid children</small>
                        </span>
                    </div>
                </section>

                <nav className={styles.topicNavigation} aria-label="Utilities topic navigation">
                    <NavLink to="/utilities/text">
                        <FiArrowLeft aria-hidden="true" />
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>Text</b>
                        </span>
                    </NavLink>
                    <NavLink to="/utilities/visibility">
                        <span>
                            <small>NEXT TOPIC</small>
                            <b>Visibility</b>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default VerticalAlignmentPage;
