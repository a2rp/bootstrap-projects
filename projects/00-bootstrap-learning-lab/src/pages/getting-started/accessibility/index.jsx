import {
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiCheck,
    FiCode,
    FiCommand,
    FiExternalLink,
    FiEye,
    FiFileText,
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

const skipLinkExample = `<a class="visually-hidden-focusable" href="#main-content">
  Skip to main content
</a>

<header>
  <nav aria-label="Main navigation">
    <a href="/">Home</a>
    <a href="/about">About</a>
  </nav>
</header>

<main id="main-content" tabindex="-1">
  <h1>Account settings</h1>
  <p>Update your profile and preferences.</p>
</main>`;

const formExample = `<form>
  <div class="mb-3">
    <label class="form-label" for="email">Email address</label>
    <input
      class="form-control"
      id="email"
      name="email"
      type="email"
      autocomplete="email"
      aria-describedby="email-help"
      required
    >
    <div class="form-text" id="email-help">
      We will use this address for account updates.
    </div>
  </div>

  <button class="btn btn-primary" type="submit">Save changes</button>
</form>`;

const validationExample = `<label for="postal-code" class="form-label">Postal code</label>
<input
  class="form-control is-invalid"
  id="postal-code"
  name="postalCode"
  aria-invalid="true"
  aria-describedby="postal-error"
>
<div class="invalid-feedback" id="postal-error">
  Enter a valid postal code, for example 94105.
</div>`;

const colorExample = `<p class="text-danger">
  <span class="visually-hidden">Error: </span>
  Your payment could not be processed. Check the card details.
</p>

<button class="btn btn-outline-secondary" type="button">
  <span aria-hidden="true">!</span>
  <span>Review required fields</span>
</button>`;

const reducedMotionExample = `/* Keep essential information available without motion. */
.notice {
  transition: opacity 180ms ease;
}

@media (prefers-reduced-motion: reduce) {
  .notice {
    scroll-behavior: auto;
    transition-duration: 0.01ms;
    animation-duration: 0.01ms;
    animation-iteration-count: 1;
  }
}`;

const Accessibility = () => (
    <article className={styles.page}>
        <div className={styles.content}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">Home</NavLink>
                <span aria-hidden="true">/</span>
                <NavLink to="/getting-started">Getting started</NavLink>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Accessibility</span>
            </nav>

            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>
                        <FiShield aria-hidden="true" /> GETTING STARTED / 10
                    </p>
                    <h1>Make Bootstrap work for more people.</h1>
                    <p className={styles.heroText}>
                        Bootstrap gives you useful styles and interactive components. Your markup,
                        color choices, and JavaScript still determine whether people can understand
                        and use the page. Learn a practical accessibility workflow you can apply
                        while building, not only at the end.
                    </p>
                    <div className={styles.heroActions}>
                        <a className={styles.primaryButton} href="#foundations">
                            Start with the basics <FiArrowDown aria-hidden="true" />
                        </a>
                        <a
                            className={styles.textLink}
                            href="https://getbootstrap.com/docs/5.3/getting-started/accessibility/"
                            rel="noreferrer"
                            target="_blank"
                        >
                            Official Bootstrap guide <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div
                    aria-label="Accessibility is built from semantic structure, keyboard support, clear visuals, and testing"
                    className={styles.heroVisual}
                >
                    <div className={styles.visualTopline}>
                        <span>BUILD WITH CARE</span>
                        <span>TEST WITH PEOPLE</span>
                    </div>
                    <div className={styles.a11yFlow}>
                        <div className={styles.principleStack}>
                            <span>
                                <FiFileText aria-hidden="true" /> Structure
                            </span>
                            <span>
                                <FiCommand aria-hidden="true" /> Keyboard
                            </span>
                            <span>
                                <FiEye aria-hidden="true" /> Perceivable
                            </span>
                        </div>
                        <div className={styles.focusPath}>
                            <i />
                            <FiArrowRight aria-hidden="true" />
                            <i />
                        </div>
                        <div className={styles.inclusiveCard}>
                            <FiShield aria-hidden="true" />
                            <strong>Usable</strong>
                            <small>for more people</small>
                        </div>
                    </div>
                    <div className={styles.visualFooter}>
                        <FiCheck aria-hidden="true" /> small checks, better experiences
                    </div>
                </div>
            </header>

            <div className={styles.quickFacts}>
                <div>
                    <FiFileText aria-hidden="true" />
                    <span>
                        <strong>Semantic HTML</strong> Give content a meaningful structure
                    </span>
                </div>
                <div>
                    <FiCommand aria-hidden="true" />
                    <span>
                        <strong>Keyboard access</strong> Reach and operate every control
                    </span>
                </div>
                <div>
                    <FiEye aria-hidden="true" />
                    <span>
                        <strong>Clear presentation</strong> Contrast, focus, labels, and motion
                    </span>
                </div>
            </div>

            <section aria-labelledby="foundations" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>01 / START WITH STRUCTURE</p>
                    <h2 id="foundations">
                        Bootstrap cannot make every page accessible automatically
                    </h2>
                    <p>
                        A framework supplies building blocks, but it cannot know the meaning of your
                        page or whether your custom colors are readable. Use semantic elements,
                        accessible names, keyboard-friendly behavior, and testing to complete the
                        work. Bootstrap components aim to support mouse, touch, keyboard, and
                        assistive technology, but the implementation still needs the right markup
                        and any required ARIA attributes or JavaScript.
                    </p>
                </div>
                <div className={styles.conceptGrid}>
                    <article>
                        <span>
                            <FiFileText aria-hidden="true" />
                        </span>
                        <h3>Meaningful HTML</h3>
                        <p>
                            Choose elements for their purpose: headings, navigation, main content,
                            links, buttons, and form controls.
                        </p>
                    </article>
                    <article>
                        <span>
                            <FiCommand aria-hidden="true" />
                        </span>
                        <h3>Equivalent controls</h3>
                        <p>
                            Make every action reachable and operable without a mouse, with visible
                            keyboard focus.
                        </p>
                    </article>
                    <article>
                        <span>
                            <FiEye aria-hidden="true" />
                        </span>
                        <h3>Perceivable information</h3>
                        <p>
                            Do not rely on color, sound, tiny text, or animation as the only way to
                            understand content.
                        </p>
                    </article>
                </div>
                <aside className={styles.noteCard}>
                    <FiCheck aria-hidden="true" />
                    <p>
                        <strong>Accessibility is a design and implementation practice.</strong>{" "}
                        Build in small checks during each component, then test the finished page in
                        realistic ways.
                    </p>
                </aside>
            </section>

            <section aria-labelledby="semantic-markup" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>02 / SEMANTIC MARKUP</p>
                    <h2 id="semantic-markup">
                        Use landmarks, headings, links, and buttons for their meaning
                    </h2>
                    <p>
                        Semantic HTML communicates a page outline and control behavior to browsers
                        and assistive technology. Use one clear page-level heading, organize related
                        content under descriptive headings, place primary content in{" "}
                        <code>main</code>, and make navigation discoverable with a labelled{" "}
                        <code>nav</code>. Use an anchor to go somewhere and a button to perform an
                        action. Bootstrap classes can style these elements without changing their
                        meaning.
                    </p>
                </div>
                <CodeBlock label="Skip link and page landmarks">{skipLinkExample}</CodeBlock>
                <div className={styles.exampleGrid}>
                    <article>
                        <span>LINK</span>
                        <h3>Move to another place</h3>
                        <p>
                            Use an anchor such as{" "}
                            <code>&lt;a href="/contact"&gt;Contact&lt;/a&gt;</code> for navigation.
                        </p>
                    </article>
                    <article>
                        <span>BUTTON</span>
                        <h3>Trigger an action</h3>
                        <p>
                            Use <code>&lt;button type="button"&gt;Open menu&lt;/button&gt;</code> to
                            perform an action on the current page.
                        </p>
                    </article>
                    <article>
                        <span>HEADING</span>
                        <h3>Describe a section</h3>
                        <p>
                            Choose heading levels to reflect the outline. Do not pick a heading only
                            because its default size looks right.
                        </p>
                    </article>
                </div>
                <aside className={styles.tipCard}>
                    <FiCheck aria-hidden="true" />
                    <p>
                        <strong>Skip links help keyboard users.</strong> Bootstrap's{" "}
                        <code>visually-hidden-focusable</code> class keeps a skip link out of the
                        visual layout until it receives keyboard focus.
                    </p>
                </aside>
            </section>

            <section aria-labelledby="keyboard-focus" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>03 / KEYBOARD AND FOCUS</p>
                    <h2 id="keyboard-focus">Make the complete interface usable with a keyboard</h2>
                    <p>
                        Press Tab to move forward, Shift+Tab to move backward, Enter to follow a
                        link or activate a button, and Space to activate a focused button or toggle.
                        The focus indicator shows where a keyboard user is. Do not remove outlines
                        unless you replace them with a clear, visible focus style. Custom controls
                        need a sensible focus order and keyboard behavior.
                    </p>
                </div>
                <div className={styles.keyboardDemo}>
                    <div className={styles.keyboardSteps}>
                        <span>
                            <kbd>Tab</kbd>
                            <small>Next control</small>
                        </span>
                        <span>
                            <kbd>Shift</kbd>
                            <b>+</b>
                            <kbd>Tab</kbd>
                            <small>Previous control</small>
                        </span>
                        <span>
                            <kbd>Enter</kbd>
                            <small>Open link or activate</small>
                        </span>
                        <span>
                            <kbd>Space</kbd>
                            <small>Activate focused button</small>
                        </span>
                    </div>
                    <div className={styles.focusExample}>
                        <span>FOCUS PREVIEW</span>
                        <button type="button">
                            Focused action <FiArrowRight aria-hidden="true" />
                        </button>
                        <p>A visible focus ring must remain easy to see against nearby colors.</p>
                    </div>
                </div>
                <div className={styles.checkGrid}>
                    <article>
                        <span>CHECK 01</span>
                        <h3>Can you reach it?</h3>
                        <p>
                            Tab through menus, buttons, form fields, dialogs, and any custom widget.
                        </p>
                    </article>
                    <article>
                        <span>CHECK 02</span>
                        <h3>Can you see focus?</h3>
                        <p>
                            Confirm the focused item has a clear visible outline and is not hidden
                            behind sticky content.
                        </p>
                    </article>
                    <article>
                        <span>CHECK 03</span>
                        <h3>Can you escape?</h3>
                        <p>
                            Dialogs and menus should not trap a user. They should close with the
                            expected keyboard action.
                        </p>
                    </article>
                </div>
            </section>

            <section aria-labelledby="forms-labels" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>04 / FORMS AND ERRORS</p>
                    <h2 id="forms-labels">
                        Give form fields labels, instructions, and useful error messages
                    </h2>
                    <p>
                        A placeholder is not a durable label because it disappears as the user
                        types. Connect a visible label to its input with matching <code>for</code>{" "}
                        and <code>id</code>
                        values. Use help text to explain expectations and associate it with
                        <code> aria-describedby</code>. When validation fails, identify the field
                        and explain how to fix it in text, not only with a red border.
                    </p>
                </div>
                <div className={styles.codeGrid}>
                    <CodeBlock label="Label and help text">{formExample}</CodeBlock>
                    <CodeBlock label="An announced validation message">
                        {validationExample}
                    </CodeBlock>
                </div>
                <div className={styles.noteCard}>
                    <FiShield aria-hidden="true" />
                    <p>
                        <strong>For custom validation:</strong> set an appropriate invalid state,
                        connect the message to the control, and move focus or announce a summary
                        when a form submission fails. Ensure the error remains available to screen
                        reader users.
                    </p>
                </div>
            </section>

            <section aria-labelledby="contrast" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>05 / COLOR AND CONTRAST</p>
                    <h2 id="contrast">Check the actual colors in your design</h2>
                    <p>
                        Bootstrap's default color combinations are not guaranteed to meet every
                        contrast need in every context. As a WCAG 2.2 reference point, normal text
                        needs at least 4.5:1 contrast, while large text needs at least 3:1.
                        Important non-text interface information such as control boundaries and
                        focus indicators also needs adequate contrast. Test your chosen foreground
                        and background pair; do not assume a color name means it is accessible.
                    </p>
                </div>
                <div className={styles.contrastLayout}>
                    <div className={styles.contrastSwatches}>
                        <div className={styles.strongContrast}>
                            <span>STRONG CONTRAST</span>
                            <strong>Readable body text</strong>
                            <small>Check the exact color pair.</small>
                        </div>
                        <div className={styles.softContrast}>
                            <span>LOW CONTRAST</span>
                            <strong>Faint text is hard to read</strong>
                            <small>Do not use color alone for meaning.</small>
                        </div>
                    </div>
                    <div className={styles.contrastNotes}>
                        <article>
                            <span>4.5:1</span>
                            <p>Minimum reference ratio for normal text.</p>
                        </article>
                        <article>
                            <span>3:1</span>
                            <p>
                                Minimum reference ratio for large text and key non-text indicators.
                            </p>
                        </article>
                        <article>
                            <span>TEST</span>
                            <p>
                                Run a contrast checker on the final foreground and background
                                colors.
                            </p>
                        </article>
                    </div>
                </div>
                <CodeBlock label="Pair color with a text explanation">{colorExample}</CodeBlock>
            </section>

            <section aria-labelledby="images-components" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>06 / IMAGES AND COMPONENTS</p>
                    <h2 id="images-components">
                        Supply context for images and check interactive patterns
                    </h2>
                    <p>
                        Give informative images concise alternative text that conveys their purpose.
                        Use empty alt text for purely decorative images so they can be skipped by
                        screen readers. Bootstrap's modal, dropdown, tooltip, and collapse patterns
                        include accessibility behavior, but authors still need correct labels,
                        relationships, and meaningful content. Follow the component documentation
                        instead of adding ARIA attributes without a clear purpose.
                    </p>
                </div>
                <div className={styles.imageCards}>
                    <article>
                        <span>INFORMATIVE IMAGE</span>
                        <h3>Describe the useful information</h3>
                        <p>
                            <code>
                                &lt;img src="chart.png" alt="Sales grew 18 percent from April to
                                June"&gt;
                            </code>
                        </p>
                    </article>
                    <article>
                        <span>DECORATIVE IMAGE</span>
                        <h3>Keep redundant art quiet</h3>
                        <p>
                            <code>&lt;img src="sparkle.svg" alt=""&gt;</code> skips a decorative
                            image when it adds no information.
                        </p>
                    </article>
                    <article>
                        <span>ICON-ONLY BUTTON</span>
                        <h3>Give the control a name</h3>
                        <p>
                            An icon can be hidden from assistive technology, but its button still
                            needs an accessible name such as <code>aria-label="Close dialog"</code>.
                        </p>
                    </article>
                </div>
            </section>

            <section aria-labelledby="motion" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>07 / MOTION AND ANIMATION</p>
                    <h2 id="motion">Respect reduced-motion preferences</h2>
                    <p>
                        Some people experience discomfort from animations, parallax effects, and
                        motion-heavy transitions. Bootstrap includes reduced-motion support for many
                        of its transitions and scrolling behavior. For custom animation, use the{" "}
                        <code>prefers-reduced-motion</code> media feature and keep essential
                        information available when motion is reduced.
                    </p>
                </div>
                <CodeBlock label="styles.css / reduced motion">{reducedMotionExample}</CodeBlock>
                <div className={styles.motionChecklist}>
                    <span>
                        <FiCheck aria-hidden="true" /> Avoid autoplaying decorative motion
                    </span>
                    <span>
                        <FiCheck aria-hidden="true" /> Provide a pause control for long-running
                        movement
                    </span>
                    <span>
                        <FiCheck aria-hidden="true" /> Keep content understandable when animation is
                        removed
                    </span>
                </div>
            </section>

            <section aria-labelledby="test-accessibility" className={styles.section}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>08 / A PRACTICAL TEST ROUTINE</p>
                    <h2 id="test-accessibility">
                        Combine quick manual checks with assistive technology
                    </h2>
                    <p>
                        Automated tools catch some common code and contrast problems, but they
                        cannot decide whether a heading makes sense or whether a dialog flow is
                        understandable. Test with the keyboard, inspect the page outline, zoom the
                        page, check contrast, and use a screen reader when possible. Treat any scan
                        as a starting point rather than proof of full accessibility.
                    </p>
                </div>
                <div className={styles.auditGrid}>
                    <article>
                        <span>01 / STRUCTURE</span>
                        <h3>Read the outline</h3>
                        <p>Check headings, landmarks, image alternatives, and link purpose.</p>
                    </article>
                    <article>
                        <span>02 / KEYBOARD</span>
                        <h3>Navigate without a mouse</h3>
                        <p>
                            Reach every action, see focus, operate controls, and leave menus and
                            dialogs.
                        </p>
                    </article>
                    <article>
                        <span>03 / VISUAL</span>
                        <h3>Zoom and inspect colors</h3>
                        <p>
                            Increase zoom and verify text, focus, controls, and status messages
                            remain usable.
                        </p>
                    </article>
                    <article>
                        <span>04 / ASSISTIVE TECH</span>
                        <h3>Listen and verify</h3>
                        <p>
                            Check names, roles, states, reading order, and changing status
                            information.
                        </p>
                    </article>
                </div>
                <div className={styles.troubleshooting}>
                    <h3>Common accessibility mistakes</h3>
                    <details>
                        <summary>Using a placeholder as the only field label</summary>
                        <p>
                            Add a persistent visible <code>label</code> associated with the input's
                            id. Placeholder text may be useful as an example, but should not replace
                            the label.
                        </p>
                    </details>
                    <details>
                        <summary>Removing the browser's focus outline</summary>
                        <p>
                            Keep the default focus indicator or create a visible replacement that
                            stands out against the surrounding interface. Test it across backgrounds
                            and themes.
                        </p>
                    </details>
                    <details>
                        <summary>Communicating errors only with red</summary>
                        <p>
                            Include a clear text message, associate it with the invalid field, and
                            expose the invalid state to assistive technology.
                        </p>
                    </details>
                    <details>
                        <summary>Assuming Bootstrap defaults guarantee conformance</summary>
                        <p>
                            Bootstrap provides accessible-oriented patterns, but content, custom
                            styles, and custom scripts affect the result. Verify the actual page in
                            context.
                        </p>
                    </details>
                </div>
            </section>

            <section aria-labelledby="practice-accessibility" className={styles.practiceSection}>
                <div className={styles.sectionHeading}>
                    <p className={styles.sectionIndex}>09 / EXERCISES WITH ANSWERS</p>
                    <h2 id="practice-accessibility">Practice accessible Bootstrap decisions</h2>
                    <p>
                        Answer each prompt before opening the explanation. Use the examples as a
                        checklist while reviewing one of your own pages.
                    </p>
                </div>
                <div className={styles.exerciseGrid}>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 01</span>
                        <h3>Should you use a link or a button to open a modal?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                Use a button because opening a modal performs an action on the
                                current page. A link is for navigation to a destination.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 02</span>
                        <h3>What does the skip link class do?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                <code>visually-hidden-focusable</code> hides the link from the
                                normal visual layout, then makes it visible when keyboard focus
                                reaches it.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 03</span>
                        <h3>How should an informative chart image be described?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                Write concise alt text that communicates the chart's important
                                information or trend. If the image is decorative and adds no
                                information, use an empty alt attribute.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 04</span>
                        <h3>What is the normal text contrast reference ratio?</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                WCAG 2.2 AA's contrast minimum for normal text is 4.5:1. Large text
                                has a 3:1 reference minimum. Check the exact colors being used.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 05</span>
                        <h3>Name two ways to test keyboard accessibility.</h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                Navigate the entire interface using Tab and Shift+Tab, then activate
                                links and buttons with keyboard keys. Also confirm focus is always
                                visible and dialogs can be exited.
                            </p>
                        </details>
                    </article>
                    <article className={styles.exerciseCard}>
                        <span>CHALLENGE 06</span>
                        <h3>
                            How do you keep custom animation comfortable for reduced-motion users?
                        </h3>
                        <details>
                            <summary>Show answer</summary>
                            <p>
                                Use <code>prefers-reduced-motion: reduce</code> to remove or greatly
                                reduce nonessential animation while preserving the information and
                                functionality.
                            </p>
                        </details>
                    </article>
                </div>
                <div className={styles.miniProject}>
                    <div>
                        <p>MINI PROJECT</p>
                        <h3>Audit a Bootstrap contact form</h3>
                        <span>
                            Review a form for labels, instructions, keyboard order, focus
                            visibility, and useful error text. Fix one issue from each category.
                        </span>
                    </div>
                    <details>
                        <summary>Show a solution checklist</summary>
                        <p>
                            Give every field a visible label and unique id. Associate instructions
                            and errors with <code>aria-describedby</code>. Use Bootstrap's form
                            classes for appearance but retain native form elements. Mark invalid
                            controls and explain each error in text. Tab through the entire form,
                            submit it with the keyboard, and verify focus and error messages remain
                            clear.
                        </p>
                    </details>
                </div>
            </section>

            <section aria-labelledby="references" className={styles.referenceSection}>
                <div>
                    <p className={styles.sectionIndex}>KEEP LEARNING</p>
                    <h2 id="references">Guides and standards</h2>
                </div>
                <div className={styles.referenceLinks}>
                    <a
                        href="https://getbootstrap.com/docs/5.3/getting-started/accessibility/"
                        rel="noreferrer"
                        target="_blank"
                    >
                        Bootstrap accessibility guide <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                        href="https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html"
                        rel="noreferrer"
                        target="_blank"
                    >
                        W3C: Keyboard access <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                        href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html"
                        rel="noreferrer"
                        target="_blank"
                    >
                        W3C: Text contrast <FiExternalLink aria-hidden="true" />
                    </a>
                </div>
            </section>

            <nav aria-label="Getting started lessons" className={styles.lessonFooter}>
                <NavLink className={styles.previousLink} to="/getting-started/vite">
                    <FiArrowLeft aria-hidden="true" />
                    <span>
                        <small>PREVIOUS LESSON</small>Vite
                    </span>
                </NavLink>
                <NavLink className={styles.nextLink} to="/getting-started/responsive-font-sizes">
                    <span>
                        <small>NEXT LESSON</small>Responsive font sizes
                    </span>
                    <FiArrowRight aria-hidden="true" />
                </NavLink>
            </nav>
        </div>
    </article>
);

export default Accessibility;
