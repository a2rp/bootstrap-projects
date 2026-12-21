import { FiArrowDown, FiArrowRight, FiCheck, FiCode, FiExternalLink, FiType } from "react-icons/fi";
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

const headingExample = [
    "<h1>Page title</h1>",
    "<h2>Major section</h2>",
    "<h3>Section within it</h3>",
    "",
    '<p class="h2">Looks like a heading,',
    "  while remaining a paragraph.</p>",
].join("\n");

const inlineExample = [
    "<p><mark>Highlighted for reference</mark></p>",
    "<p><del>Removed from the draft</del></p>",
    "<p><ins>Added in this revision</ins></p>",
    "<p><strong>Important</strong> and <em>emphasized</em></p>",
    '<p><abbr title="Cascading Style Sheets">CSS</abbr></p>',
].join("\n");

const utilityExample = [
    '<p class="text-center text-md-start">',
    "  Center on phones, start aligned from md",
    "</p>",
    '<p class="fs-4 fw-semibold lh-base">',
    "  Readable size, weight, and line height",
    "</p>",
    '<p class="text-uppercase text-primary">Status: ready</p>',
].join("\n");

const listExample = [
    '<ul class="list-unstyled">',
    "  <li>Overview</li>",
    "  <li>Examples</li>",
    "</ul>",
    "",
    '<ul class="list-inline">',
    '  <li class="list-inline-item">Design</li>',
    '  <li class="list-inline-item">Build</li>',
    "</ul>",
].join("\n");

const Typography = () => (
    <article className={styles.page}>
        <div className={styles.content}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">Home</NavLink>
                <span aria-hidden="true">/</span>
                <NavLink to="/content">Content</NavLink>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Typography</span>
            </nav>

            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>
                        <FiType aria-hidden="true" /> CONTENT / 02
                    </p>
                    <h1>Make content easier to read, scan, and understand.</h1>
                    <p className={styles.heroText}>
                        Bootstrap typography gives you a clear set of defaults and classes for
                        headings, body copy, quotes, lists, and inline text. Learn when to use
                        semantic HTML and when a utility class is useful.
                    </p>
                    <div className={styles.heroActions}>
                        <a href="#type-basics" className={styles.primaryAction}>
                            Explore typography <FiArrowDown aria-hidden="true" />
                        </a>
                        <a
                            href="https://getbootstrap.com/docs/5.3/content/typography/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Official documentation <FiExternalLink aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div
                    className={styles.heroVisual}
                    aria-label="A type scale from page title to supporting text"
                >
                    <div className={styles.visualTop}>
                        <span>TYPE HIERARCHY</span>
                        <span>BOOTSTRAP 5.3</span>
                    </div>
                    <div className={styles.typeSpecimen}>
                        <span>h1</span>
                        <b>Page title</b>
                        <span>h2</span>
                        <strong>Section heading</strong>
                        <span>body</span>
                        <p>Clear text helps readers find the important idea.</p>
                    </div>
                    <div className={styles.heroCaption}>
                        <FiCheck aria-hidden="true" /> Structure first. Styling second.
                    </div>
                </div>
            </header>

            <section className={styles.introSection} id="type-basics">
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>A USEFUL TYPE SYSTEM</p>
                    <h2>Typography is the way written content looks and feels.</h2>
                </div>
                <div className={styles.introCopy}>
                    <p>
                        Good typography gives readers clues about what is important, which ideas
                        belong together, and where to look next. Bootstrap starts with a native
                        system font stack and a body font size that respects the browser's default
                        root size.
                    </p>
                    <p>
                        Use semantic headings to describe the document outline. Then use Bootstrap
                        classes like <code>.display-*</code>, <code>.lead</code>, or text utilities
                        to refine appearance without changing meaning.
                    </p>
                </div>
                <div className={styles.typePrinciples}>
                    <span>
                        <b>Hierarchy</b>
                        <small>make sections easy to scan</small>
                    </span>
                    <span>
                        <b>Measure</b>
                        <small>keep line lengths comfortable</small>
                    </span>
                    <span>
                        <b>Contrast</b>
                        <small>separate title and supporting copy</small>
                    </span>
                    <span>
                        <b>Consistency</b>
                        <small>repeat a small type scale</small>
                    </span>
                </div>
            </section>

            <section className={styles.headingsSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>HEADINGS AND DISPLAY STYLES</p>
                        <h2>Choose a heading by its meaning, not just its size.</h2>
                    </div>
                    <p>
                        Use h1 through h6 to organize content in order. Use a class when you want
                        different visual sizing without changing the semantic level.
                    </p>
                </div>
                <div className={styles.headingsGrid}>
                    <div className={styles.headingPreview}>
                        <span className={styles.previewLabel}>SEMANTIC OUTLINE</span>
                        <h1>Page title</h1>
                        <h2>First main section</h2>
                        <h3>A section inside it</h3>
                        <h4>A smaller point</h4>
                        <h5>Supporting detail</h5>
                        <h6>Small heading</h6>
                        <div className={styles.displayPreview}>
                            <span>DISPLAY STYLE</span>
                            <b className={styles.displayFive}>A bold visual title</b>
                            <small>
                                Still choose a semantic heading element for the page outline.
                            </small>
                        </div>
                    </div>
                    <CodeBlock label="Heading tags and visual heading classes">
                        {headingExample}
                    </CodeBlock>
                </div>
                <div className={styles.headingNote}>
                    <FiCheck aria-hidden="true" />
                    <p>
                        Do not skip heading levels just to get a smaller or larger font. Choose the
                        right level, then adjust its look with CSS or a utility class.
                    </p>
                </div>
            </section>

            <section className={styles.bodyTextSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>BODY TEXT AND LEAD PARAGRAPHS</p>
                        <h2>Use paragraph length and spacing to keep a page comfortable.</h2>
                    </div>
                    <p>
                        Most reading happens in body copy. A clear first paragraph can introduce a
                        section before its details begin.
                    </p>
                </div>
                <div className={styles.bodyTextGrid}>
                    <div className={styles.paragraphPreview}>
                        <span className={styles.previewLabel}>REGULAR BODY COPY</span>
                        <p>
                            Bootstrap sets a readable baseline for body text. Keep each paragraph
                            focused on one idea, then give the reader a natural pause before the
                            next.
                        </p>
                        <div className={styles.leadSample}>
                            <span>.lead</span>
                            <p className={styles.leadText}>
                                A lead paragraph draws attention to the opening idea of an article
                                or section.
                            </p>
                        </div>
                    </div>
                    <div className={styles.readingCard}>
                        <span className={styles.previewLabel}>A SIMPLE READING CHECK</span>
                        <div>
                            <b>Too dense</b>
                            <p>
                                One long paragraph that mixes a claim, background, instructions, and
                                several separate examples can be hard to scan or remember.
                            </p>
                        </div>
                        <div>
                            <b>Easier to follow</b>
                            <p>
                                Split the ideas into short paragraphs. Add a heading when the
                                subject changes, and use a list when order or grouping matters.
                            </p>
                        </div>
                    </div>
                </div>
                <CodeBlock label="Introduce a section with a lead paragraph">
                    {[
                        '<section aria-labelledby="updates-title">',
                        '  <h2 id="updates-title">Product updates</h2>',
                        '  <p class="lead">A short introduction to the latest changes.</p>',
                        "  <p>Then add the full explanation and supporting details.</p>",
                        "</section>",
                    ].join("\n")}
                </CodeBlock>
            </section>

            <section className={styles.inlineSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>INLINE TEXT ELEMENTS</p>
                        <h2>Choose markup that describes why the text is different.</h2>
                    </div>
                    <p>
                        Semantic inline elements communicate meaning. Do not select tags only
                        because a browser makes them bold or underlined.
                    </p>
                </div>
                <div className={styles.inlineGrid}>
                    <div className={styles.inlinePreview}>
                        <span className={styles.previewLabel}>A REVISION NOTE</span>
                        <p>
                            Use <mark>mark</mark> when a phrase is highlighted for reference.
                        </p>
                        <p>
                            <del>Remove this old instruction.</del>{" "}
                            <ins>Add the updated instruction.</ins>
                        </p>
                        <p>
                            <strong>Strong importance</strong> is different from{" "}
                            <em>emphasis in speech</em>.
                        </p>
                        <p>
                            <small>Small print can hold supporting or legal details.</small>
                        </p>
                        <p>
                            The <abbr title="HyperText Markup Language">HTML</abbr> abbreviation has
                            an expanded meaning.
                        </p>
                    </div>
                    <CodeBlock label="Meaningful inline elements">{inlineExample}</CodeBlock>
                </div>
                <div className={styles.semanticNotes}>
                    <span>
                        <code>strong</code>
                        <small>importance</small>
                    </span>
                    <span>
                        <code>em</code>
                        <small>emphasis</small>
                    </span>
                    <span>
                        <code>mark</code>
                        <small>highlight for reference</small>
                    </span>
                    <span>
                        <code>del / ins</code>
                        <small>removed and added text</small>
                    </span>
                    <span>
                        <code>small</code>
                        <small>fine print or side comment</small>
                    </span>
                </div>
            </section>

            <section className={styles.utilitiesSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>TEXT UTILITIES</p>
                        <h2>Make a small, local adjustment with a clear class.</h2>
                    </div>
                    <p>
                        Bootstrap includes utility classes for alignment, wrapping, transform, size,
                        weight, line height, and decoration.
                    </p>
                </div>
                <div className={styles.utilityGrid}>
                    <div className={styles.utilityPreview}>
                        <span className={styles.previewLabel}>UTILITY PLAYGROUND</span>
                        <p className={styles.alignExample}>
                            Centered on a narrow screen, then start aligned from md.
                        </p>
                        <p className={styles.fontExample}>
                            A semibold paragraph with comfortable line-height.
                        </p>
                        <p className={styles.transformExample}>status: ready</p>
                        <div className={styles.utilityTags}>
                            <span>text-md-start</span>
                            <span>fs-4</span>
                            <span>fw-semibold</span>
                            <span>lh-base</span>
                            <span>text-uppercase</span>
                        </div>
                    </div>
                    <CodeBlock label="Combine a few text utilities">{utilityExample}</CodeBlock>
                </div>
                <div className={styles.utilityCaution}>
                    <FiCheck aria-hidden="true" />
                    <p>
                        Use alignment utilities with care. Long justified text can create uneven
                        gaps between words and make reading harder.
                    </p>
                </div>
            </section>

            <section className={styles.listsSection}>
                <div className={styles.sectionTitle}>
                    <div>
                        <p className={styles.eyebrow}>LISTS AND DESCRIPTION GROUPS</p>
                        <h2>Lists make related items easier to scan.</h2>
                    </div>
                    <p>
                        Keep lists semantic. Use list utilities when you want to change their visual
                        treatment.
                    </p>
                </div>
                <div className={styles.listGrid}>
                    <div className={styles.listPreview}>
                        <span className={styles.previewLabel}>UNSTYLED NAV ITEMS</span>
                        <ul className={styles.unstyledList}>
                            <li>Overview</li>
                            <li>Examples</li>
                            <li>Resources</li>
                        </ul>
                        <span className={styles.previewLabel}>INLINE TOPICS</span>
                        <ul className={styles.inlineList}>
                            <li>Design</li>
                            <li>Build</li>
                            <li>Review</li>
                        </ul>
                    </div>
                    <div className={styles.descriptionPreview}>
                        <span className={styles.previewLabel}>DESCRIPTION LIST</span>
                        <dl>
                            <dt>Typography</dt>
                            <dd>The visual presentation of written language.</dd>
                            <dt>Hierarchy</dt>
                            <dd>A structure that shows the relative importance of content.</dd>
                        </dl>
                    </div>
                    <CodeBlock label="List classes for different layouts">{listExample}</CodeBlock>
                </div>
            </section>

            <section className={styles.quotesSection}>
                <div className={styles.quoteCopy}>
                    <p className={styles.eyebrow}>BLOCKQUOTES</p>
                    <h2>Separate a longer quotation from your own paragraph.</h2>
                    <p>
                        Use a blockquote for a substantial quotation. Include a source when the
                        quote comes from another person or publication.
                    </p>
                </div>
                <figure className={styles.quoteCard}>
                    <blockquote>
                        <p>
                            Typography works best when it helps the reader understand what to notice
                            next.
                        </p>
                    </blockquote>
                    <figcaption>
                        Design note <cite> - Learning journal</cite>
                    </figcaption>
                </figure>
                <CodeBlock label="Quote with a clear source">
                    {[
                        "<figure>",
                        '  <blockquote class="blockquote">',
                        "    <p>A short quotation goes here.</p>",
                        "  </blockquote>",
                        '  <figcaption class="blockquote-footer">',
                        "    Source name in <cite>Work title</cite>",
                        "  </figcaption>",
                        "</figure>",
                    ].join("\n")}
                </CodeBlock>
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
                            <span>01</span> What makes an h2 the right choice?
                        </summary>
                        <p>
                            <b>Answer:</b> Use h2 when the content is a section directly below the
                            page's h1. Choose it by document structure, not by the font size it
                            produces.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>02</span> How can a paragraph look like an h2 without changing its
                            semantic role?
                        </summary>
                        <p>
                            <b>Answer:</b> Apply the <code>.h2</code> class to the paragraph. Use a
                            real heading when the text starts a section.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>03</span> Which class makes an introductory paragraph stand out?
                        </summary>
                        <p>
                            <b>Answer:</b> Use <code>.lead</code> on the paragraph that introduces
                            the main idea of an article or section.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>04</span> Should you use strong or b to show importance?
                        </summary>
                        <p>
                            <b>Answer:</b> Use <code>&lt;strong&gt;</code> when the content has
                            strong importance. Use <code>&lt;b&gt;</code> only to draw attention
                            without adding importance.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>05</span> Which text utility aligns content from medium screens
                            and wider?
                        </summary>
                        <p>
                            <b>Answer:</b> Use a responsive class such as <code>text-md-start</code>
                            . It applies the alignment from the md breakpoint upward.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>06</span> How do you remove list markers and default left padding?
                        </summary>
                        <p>
                            <b>Answer:</b> Apply <code>.list-unstyled</code> to the list. Keep list
                            semantics even when the markers are hidden.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>07</span> What does text-capitalize change?
                        </summary>
                        <p>
                            <b>Answer:</b> It uppercases the first letter of each word. It does not
                            normalize the rest of the word, so use it only when that behavior is
                            suitable.
                        </p>
                    </details>
                    <details>
                        <summary>
                            <span>08</span> Why should you avoid long justified paragraphs?
                        </summary>
                        <p>
                            <b>Answer:</b> Justification can create uneven spaces between words.
                            Those gaps interrupt the reader's eye and make long text harder to
                            follow.
                        </p>
                    </details>
                </div>
            </section>

            <section className={styles.challengeSection}>
                <div className={styles.challengeHeader}>
                    <div>
                        <p className={styles.eyebrow}>MINI CHALLENGE</p>
                        <h2>Format a short article introduction.</h2>
                        <p>
                            Create a semantic page title, a lead, a section heading, one paragraph
                            with emphasis, and a short list. Use responsive alignment for the
                            section heading.
                        </p>
                    </div>
                    <div className={styles.challengeIcon}>
                        <FiType aria-hidden="true" />
                    </div>
                </div>
                <CodeBlock label="One possible answer">
                    {[
                        "<article>",
                        "  <h1>Plan a better study session</h1>",
                        '  <p class="lead">A simple plan helps you focus on one useful task.</p>',
                        '  <h2 class="text-center text-md-start">Before you begin</h2>',
                        "  <p>Choose one goal and <strong>remove distractions</strong>.</p>",
                        '  <ul class="list-unstyled">',
                        "    <li>Set a short timer</li>",
                        "    <li>Keep notes nearby</li>",
                        "  </ul>",
                        "</article>",
                    ].join("\n")}
                </CodeBlock>
                <p className={styles.challengeNote}>
                    <FiCheck aria-hidden="true" /> The heading outline communicates structure while
                    classes only adjust presentation.
                </p>
            </section>

            <section className={styles.referenceSection}>
                <div>
                    <p className={styles.eyebrow}>KEEP LEARNING</p>
                    <h2>Official Bootstrap references</h2>
                    <p>
                        Use these guides for complete examples, utility variants, and responsive
                        font sizing.
                    </p>
                </div>
                <div className={styles.referenceLinks}>
                    <a
                        href="https://getbootstrap.com/docs/5.3/content/typography/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Typography <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                        href="https://getbootstrap.com/docs/5.3/utilities/text/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Text utilities <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                        href="https://getbootstrap.com/docs/5.3/content/reboot/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Reboot <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                        href="https://getbootstrap.com/docs/5.3/getting-started/rfs/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Responsive font sizes <FiExternalLink aria-hidden="true" />
                    </a>
                </div>
            </section>

            <nav className={styles.pageNavigation} aria-label="Lesson navigation">
                <NavLink to="/content/reboot" className={styles.previousLink}>
                    <span>PREVIOUS TOPIC</span>
                    <b>
                        <FiArrowRight aria-hidden="true" /> Reboot
                    </b>
                </NavLink>
                <NavLink to="/content/images" className={styles.nextLink}>
                    <span>NEXT TOPIC</span>
                    <b>
                        Images <FiArrowRight aria-hidden="true" />
                    </b>
                </NavLink>
            </nav>
        </div>
    </article>
);

export default Typography;
