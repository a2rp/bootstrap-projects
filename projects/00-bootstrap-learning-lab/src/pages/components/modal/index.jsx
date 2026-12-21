import { useRef, useState } from "react";
import {
    FiAlertCircle,
    FiArrowDown,
    FiArrowRight,
    FiCheck,
    FiCheckCircle,
    FiCode,
    FiExternalLink,
    FiInfo,
    FiLayers,
    FiMaximize2,
    FiMinimize2,
    FiMousePointer,
    FiPlus,
    FiSave,
    FiShield,
    FiX,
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

const basicCode = [
    '<button type="button" class="btn btn-primary"',
    '  data-bs-toggle="modal"',
    '  data-bs-target="#profileModal">',
    "  Edit profile",
    "</button>",
    "",
    '<div class="modal fade" id="profileModal"',
    '  tabindex="-1" aria-labelledby="profileModalTitle"',
    '  aria-hidden="true">',
    '  <div class="modal-dialog">',
    '    <div class="modal-content">',
    '      <div class="modal-header">',
    '        <h1 class="modal-title fs-5" id="profileModalTitle">',
    "          Edit profile",
    "        </h1>",
    '        <button type="button" class="btn-close"',
    '          data-bs-dismiss="modal" aria-label="Close">',
    "        </button>",
    "      </div>",
    '      <div class="modal-body">Dialog content goes here.</div>',
    '      <div class="modal-footer">',
    '        <button type="button" class="btn btn-secondary"',
    '          data-bs-dismiss="modal">Cancel</button>',
    '        <button type="button" class="btn btn-primary">Save</button>',
    "      </div>",
    "    </div>",
    "  </div>",
    "</div>",
].join("\n");

const anatomyCode = [
    '<div class="modal">',
    '  <div class="modal-dialog">',
    '    <div class="modal-content">',
    '      <div class="modal-header">Title and close button</div>',
    '      <div class="modal-body">Main content</div>',
    '      <div class="modal-footer">Related actions</div>',
    "    </div>",
    "  </div>",
    "</div>",
].join("\n");

const optionsCode = [
    "<!-- Center the dialog vertically -->",
    '<div class="modal-dialog modal-dialog-centered">...</div>',
    "",
    "<!-- Let the body scroll inside the dialog -->",
    '<div class="modal-dialog modal-dialog-scrollable">...</div>',
    "",
    "<!-- Set an optional width -->",
    '<div class="modal-dialog modal-lg">...</div>',
    "",
    "<!-- Use a static backdrop -->",
    '<div class="modal" data-bs-backdrop="static"',
    '  data-bs-keyboard="false">...</div>',
].join("\n");

const jsCode = [
    'import { Modal } from "bootstrap";',
    "",
    'const modalElement = document.getElementById("profileModal");',
    "const profileModal = Modal.getOrCreateInstance(modalElement);",
    "",
    "profileModal.show();",
    "// Later, when the task is complete:",
    "profileModal.hide();",
].join("\n");

const exercises = [
    {
        question: "What does data-bs-target connect to?",
        answer: 'It points to the id of the modal element. For example, data-bs-target="#profileModal" opens the element whose id is profileModal. Keep ids unique on the page.',
    },
    {
        question: "Why should a modal have a visible title and a close action?",
        answer: "The title gives the dialog a clear purpose, and a close action provides a predictable exit. Connect the title with aria-labelledby so assistive technology can announce the dialog's name.",
    },
    {
        question:
            "What is the difference between modal-dialog-centered and modal-dialog-scrollable?",
        answer: "The centered modifier vertically centers the dialog in the viewport. The scrollable modifier keeps the header and footer in place while the dialog body can scroll when content is tall.",
    },
    {
        question: "Does a modal trigger need to be a button?",
        answer: "Use a button when opening the modal performs an action on the current page. Use a link only when the destination is truly a URL. A button gives the correct keyboard and assistive technology behavior for an action.",
    },
    {
        question: "What does a static backdrop do?",
        answer: 'With data-bs-backdrop="static", clicking outside the modal does not close it. If keyboard dismissal is also disabled, provide clear close or cancel controls inside the dialog so users can still leave it.',
    },
    {
        question: "Can Bootstrap show two modal windows on top of each other?",
        answer: "Bootstrap supports one modal at a time. Avoid nested dialogs; they make focus, escape behavior, and the user's sense of context difficult to manage.",
    },
];

const ModalPage = () => {
    const dialogRef = useRef(null);
    const [displayName, setDisplayName] = useState("Ashish Ranjan");
    const [draftName, setDraftName] = useState("Ashish Ranjan");
    const [saved, setSaved] = useState(false);
    const [staticBackdrop, setStaticBackdrop] = useState(false);

    const openDialog = (useStaticBackdrop = false) => {
        setStaticBackdrop(useStaticBackdrop);
        setDraftName(displayName);
        if (!dialogRef.current?.open) dialogRef.current?.showModal();
    };

    const closeDialog = () => dialogRef.current?.close();

    const saveProfile = (event) => {
        event.preventDefault();
        const cleanName = draftName.trim();
        if (cleanName) {
            setDisplayName(cleanName);
            setSaved(true);
            closeDialog();
        }
    };

    const handleBackdropClick = (event) => {
        if (event.target === dialogRef.current && !staticBackdrop) closeDialog();
    };

    const handleCancel = (event) => {
        if (staticBackdrop) event.preventDefault();
    };

    return (
        <article className={styles.page}>
            <div className={styles.content}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <NavLink to="/">Home</NavLink>
                    <span aria-hidden="true">/</span>
                    <NavLink to="/components">Components</NavLink>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Modal</span>
                </nav>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <FiLayers aria-hidden="true" /> COMPONENTS / MODAL
                        </p>
                        <h1>Bring one focused task above the rest of the page.</h1>
                        <p className={styles.heroText}>
                            A modal dialog asks someone to finish or review a focused task before
                            returning to the page. Learn its parts, open and close behavior,
                            responsive options, and the accessibility details that make a dialog
                            understandable.
                        </p>
                        <div className={styles.heroActions}>
                            <a className={styles.primaryAction} href="#modal-preview">
                                Open the live demo <FiArrowDown aria-hidden="true" />
                            </a>
                            <a
                                href="https://getbootstrap.com/docs/5.3/components/modal/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Official documentation <FiExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div
                        className={styles.heroVisual}
                        aria-label="Illustration of a dialog above a page"
                    >
                        <div className={styles.heroPage}>
                            <div className={styles.heroPageTop}>
                                <span />
                                <span />
                                <span />
                            </div>
                            <div className={styles.heroPageTitle} />
                            <div className={styles.heroPageText} />
                            <div className={styles.heroPageTextShort} />
                            <div className={styles.heroPageCard}>
                                <span />
                                <span />
                                <span />
                            </div>
                        </div>
                        <div className={styles.heroDialog}>
                            <div className={styles.heroDialogTop}>
                                <span>EDIT PROFILE</span>
                                <FiX aria-hidden="true" />
                            </div>
                            <b>One focused task.</b>
                            <span className={styles.heroDialogLine} />
                            <span className={styles.heroDialogLineShort} />
                            <div className={styles.heroDialogActions}>
                                <span>Cancel</span>
                                <span>Save changes</span>
                            </div>
                        </div>
                        <div className={styles.heroOverlay} />
                        <div className={styles.heroCaption}>
                            <span /> DIALOG / BACKDROP / ACTION
                        </div>
                    </div>
                </header>

                <section className={styles.introSection}>
                    <div className={styles.sectionHeading}>
                        <p className={styles.eyebrow}>THE IDEA</p>
                        <h2>A dialog puts a short, important flow in focus.</h2>
                    </div>
                    <div className={styles.introCopy}>
                        <p>
                            Bootstrap's modal component combines a fixed backdrop with a dialog
                            panel. The backdrop visually separates the dialog from the page, while
                            the panel holds a title, task content, and actions that belong together.
                        </p>
                        <p>
                            Good uses include editing a small record, confirming a consequential
                            action, or showing details that are useful without leaving the current
                            page. Avoid using a modal for long reading, complex multi-step work, or
                            information that should always remain visible.
                        </p>
                    </div>
                    <div className={styles.principleRow}>
                        <span>
                            <FiMousePointer aria-hidden="true" />
                            <b>Trigger</b>
                            <small>A button starts the task</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <FiLayers aria-hidden="true" />
                            <b>Dialog</b>
                            <small>One focused piece of content</small>
                        </span>
                        <FiArrowRight aria-hidden="true" />
                        <span>
                            <FiCheckCircle aria-hidden="true" />
                            <b>Return</b>
                            <small>Close and continue the page</small>
                        </span>
                    </div>
                </section>

                <section className={styles.previewSection} id="modal-preview">
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>LIVE PREVIEW / EDIT PROFILE</p>
                            <h2>Open a small, useful form.</h2>
                        </div>
                        <p>
                            This lesson's interactive demo uses the browser's native dialog with
                            React state, so focus handling, Escape, and returning to the trigger
                            work without extra code. It is a teaching demo of dialog behavior;
                            Bootstrap's own modal classes and JavaScript are shown in the code
                            examples below.
                        </p>
                    </div>
                    <div className={styles.previewSurface}>
                        <div className={styles.previewToolbar}>
                            <span>
                                <span className={styles.liveDot} /> PROFILE SETTINGS
                            </span>
                            <span>LOCAL DEMO</span>
                        </div>
                        <div className={styles.profilePanel}>
                            <div className={styles.avatar} aria-hidden="true">
                                AR
                            </div>
                            <div className={styles.profileDetails}>
                                <small>DISPLAY NAME</small>
                                <b>{displayName}</b>
                                <span>Shown on your public profile</span>
                            </div>
                            <button
                                className={styles.editButton}
                                type="button"
                                onClick={() => openDialog(false)}
                            >
                                Edit profile <FiArrowRight aria-hidden="true" />
                            </button>
                        </div>
                        <div className={styles.demoStatus} aria-live="polite">
                            {saved ? (
                                <>
                                    <FiCheckCircle aria-hidden="true" /> Profile saved. Your new
                                    name is shown above.
                                </>
                            ) : (
                                <>
                                    <FiInfo aria-hidden="true" /> Open the dialog, change the name,
                                    and save it to see the update.
                                </>
                            )}
                        </div>
                        <div className={styles.demoActions}>
                            <button
                                type="button"
                                className={styles.staticButton}
                                onClick={() => openDialog(true)}
                            >
                                Try static backdrop
                            </button>
                            <span>
                                In this mode, click outside or press Escape. Use the dialog's close
                                or cancel controls to exit.
                            </span>
                        </div>
                    </div>
                    <dialog
                        ref={dialogRef}
                        className={styles.dialog}
                        aria-labelledby="profile-dialog-title"
                        onClick={handleBackdropClick}
                        onCancel={handleCancel}
                        onClose={() => setStaticBackdrop(false)}
                    >
                        <div className={styles.dialogPanel}>
                            <div className={styles.dialogHeader}>
                                <span className={styles.dialogIcon}>
                                    <FiShield aria-hidden="true" />
                                </span>
                                <div>
                                    <p>PROFILE SETTINGS</p>
                                    <h2 id="profile-dialog-title">Edit your display name</h2>
                                </div>
                                <button
                                    type="button"
                                    className={styles.iconClose}
                                    aria-label="Close profile dialog"
                                    onClick={closeDialog}
                                >
                                    <FiX aria-hidden="true" />
                                </button>
                            </div>
                            <form onSubmit={saveProfile}>
                                <div className={styles.dialogBody}>
                                    <label htmlFor="display-name">Display name</label>
                                    <input
                                        id="display-name"
                                        name="displayName"
                                        autoComplete="name"
                                        value={draftName}
                                        onChange={(event) => setDraftName(event.target.value)}
                                    />
                                    <small>This name appears in your profile and activity.</small>
                                    {staticBackdrop && (
                                        <p className={styles.staticHint}>
                                            <FiAlertCircle aria-hidden="true" /> Static backdrop is
                                            on. Close this dialog with its controls.
                                        </p>
                                    )}
                                </div>
                                <div className={styles.dialogFooter}>
                                    <button
                                        type="button"
                                        className={styles.cancelButton}
                                        onClick={closeDialog}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className={styles.saveButton}
                                        disabled={!draftName.trim()}
                                    >
                                        <FiSave aria-hidden="true" /> Save changes
                                    </button>
                                </div>
                            </form>
                        </div>
                    </dialog>
                    <CodeBlock label="Bootstrap data attributes and modal structure">
                        {basicCode}
                    </CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            The trigger's <code>data-bs-target</code> must match the modal's unique{" "}
                            <code>id</code>. Bootstrap's JavaScript handles opening, closing, the
                            backdrop, Escape, and focus behavior for this markup.
                        </p>
                    </div>
                </section>

                <section className={styles.anatomySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>01 / PARTS OF A MODAL</p>
                            <h2>Give each section one clear job.</h2>
                        </div>
                        <p>
                            Bootstrap keeps a stable outer structure. Put the dialog's inner content
                            into a header, body, and optional footer so the layout is easy to scan.
                        </p>
                    </div>
                    <div className={styles.anatomyGrid}>
                        <article>
                            <span className={styles.partNumber}>01</span>
                            <h3>Header</h3>
                            <p>
                                A concise title names the task. Add a close button with a specific
                                accessible label.
                            </p>
                            <code>modal-header</code>
                        </article>
                        <article>
                            <span className={styles.partNumber}>02</span>
                            <h3>Body</h3>
                            <p>
                                Place the form, message, or details here. This is the required
                                content area.
                            </p>
                            <code>modal-body</code>
                        </article>
                        <article>
                            <span className={styles.partNumber}>03</span>
                            <h3>Footer</h3>
                            <p>
                                Group the actions that complete or leave the task. Use clear verbs
                                such as Save or Cancel.
                            </p>
                            <code>modal-footer</code>
                        </article>
                    </div>
                    <CodeBlock label="The Bootstrap modal element hierarchy">
                        {anatomyCode}
                    </CodeBlock>
                </section>

                <section className={styles.optionsSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>02 / SIZE, POSITION, AND SCROLL</p>
                            <h2>Fit the dialog to the amount of work.</h2>
                        </div>
                        <p>
                            Bootstrap offers width modifiers and dialog behavior modifiers. Use the
                            smallest dialog that fits its content, then test at mobile widths.
                        </p>
                    </div>
                    <div className={styles.optionGrid}>
                        <article className={styles.optionCard}>
                            <span>
                                <FiMinimize2 aria-hidden="true" />
                            </span>
                            <div>
                                <b>Size</b>
                                <p>
                                    Use <code>modal-sm</code>, <code>modal-lg</code>,{" "}
                                    <code>modal-xl</code>, or <code>modal-xxl</code> when the
                                    content needs a different width.
                                </p>
                            </div>
                        </article>
                        <article className={styles.optionCard}>
                            <span>
                                <FiLayers aria-hidden="true" />
                            </span>
                            <div>
                                <b>Centered</b>
                                <p>
                                    Add <code>modal-dialog-centered</code> when vertical centering
                                    helps a short dialog feel balanced.
                                </p>
                            </div>
                        </article>
                        <article className={styles.optionCard}>
                            <span>
                                <FiArrowDown aria-hidden="true" />
                            </span>
                            <div>
                                <b>Scrollable</b>
                                <p>
                                    Add <code>modal-dialog-scrollable</code> when the body may be
                                    taller than the available viewport.
                                </p>
                            </div>
                        </article>
                        <article className={styles.optionCard}>
                            <span>
                                <FiMaximize2 aria-hidden="true" />
                            </span>
                            <div>
                                <b>Fullscreen</b>
                                <p>
                                    Use <code>modal-fullscreen</code> or a breakpoint-specific
                                    variant for a mobile-focused full-screen flow.
                                </p>
                            </div>
                        </article>
                    </div>
                    <CodeBlock label="Common modal-dialog modifiers">{optionsCode}</CodeBlock>
                    <div className={styles.usageCallout}>
                        <FiCheckCircle aria-hidden="true" />
                        <p>
                            Long content should scroll inside the modal body instead of pushing the
                            header and close button out of reach. A tall dialog should never make
                            its final action impossible to find.
                        </p>
                    </div>
                </section>

                <section className={styles.behaviorSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>03 / OPEN AND CLOSE BEHAVIOR</p>
                            <h2>Choose data attributes or the JavaScript API.</h2>
                        </div>
                        <p>
                            Data attributes are convenient for straightforward triggers. The
                            JavaScript API is useful when application logic must decide when to open
                            or close a modal.
                        </p>
                    </div>
                    <div className={styles.behaviorGrid}>
                        <article className={styles.behaviorCard}>
                            <span className={styles.behaviorIcon}>
                                <FiMousePointer aria-hidden="true" />
                            </span>
                            <div>
                                <b>Data API</b>
                                <p>
                                    Bootstrap listens for data attributes on the trigger and dismiss
                                    buttons. Keep the target and modal id in sync.
                                </p>
                                <code>data-bs-toggle=&quot;modal&quot;</code>
                            </div>
                        </article>
                        <article className={styles.behaviorCard}>
                            <span className={styles.behaviorIcon}>
                                <FiCode aria-hidden="true" />
                            </span>
                            <div>
                                <b>JavaScript API</b>
                                <p>
                                    Create or retrieve an instance, then call show or hide after
                                    your own logic has run.
                                </p>
                                <code>Modal.getOrCreateInstance(element)</code>
                            </div>
                        </article>
                    </div>
                    <CodeBlock label="Import and control a Bootstrap modal">{jsCode}</CodeBlock>
                    <div className={styles.noteStrip}>
                        <FiInfo aria-hidden="true" />
                        <p>
                            For these Bootstrap examples to work, include Bootstrap's JavaScript
                            bundle as well as its CSS. In a Vite app, install the{" "}
                            <code>bootstrap</code> package and import its bundle once. CSS alone
                            gives the modal its appearance, but does not open or dismiss it.
                        </p>
                    </div>
                    <div className={styles.warningStrip}>
                        <FiAlertCircle aria-hidden="true" />
                        <p>
                            Do not add a second modal on top of an open one. Bootstrap supports one
                            modal at a time. Finish or cancel the current task before opening
                            another dialog.
                        </p>
                    </div>
                </section>

                <section className={styles.accessibilitySection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>04 / ACCESSIBILITY CHECK</p>
                            <h2>A dialog needs a name, a way in, and a way out.</h2>
                        </div>
                        <p>
                            Bootstrap manages much of the interaction, but your markup and content
                            still need to explain the task. Think about keyboard users and screen
                            reader users before polishing the animation.
                        </p>
                    </div>
                    <div className={styles.accessGrid}>
                        <div className={styles.accessChecklist}>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Name the dialog</b>
                                    <small>
                                        Use aria-labelledby to point to its visible title.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Make dismissal clear</b>
                                    <small>
                                        Include an accessible close button and a Cancel action when
                                        appropriate.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Keep focus in context</b>
                                    <small>
                                        Allow the modal script to manage focus and return it to the
                                        trigger.
                                    </small>
                                </span>
                            </div>
                            <div>
                                <FiCheck aria-hidden="true" />
                                <span>
                                    <b>Respect reduced motion</b>
                                    <small>
                                        Bootstrap's transition responds to the reduced motion
                                        preference.
                                    </small>
                                </span>
                            </div>
                        </div>
                        <div className={styles.accessNote}>
                            <FiInfo aria-hidden="true" />
                            <b>Do not rely on autofocus.</b>
                            <p>
                                The HTML autofocus attribute has no effect inside a Bootstrap modal.
                                If a specific field should receive focus after the modal opens,
                                focus it after Bootstrap reports that the modal is shown.
                            </p>
                        </div>
                    </div>
                </section>

                <section className={styles.exerciseSection}>
                    <div className={styles.sectionTitle}>
                        <div>
                            <p className={styles.eyebrow}>PRACTICE / ANSWERS INCLUDED</p>
                            <h2>Review the important modal decisions.</h2>
                        </div>
                        <p>
                            Try answering each prompt yourself, then expand it to compare your
                            reasoning.
                        </p>
                    </div>
                    <div className={styles.exerciseList}>
                        {exercises.map((exercise, index) => (
                            <details className={styles.exercise} key={exercise.question}>
                                <summary>
                                    <span className={styles.exerciseIndex}>
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                    <span>{exercise.question}</span>
                                    <FiPlus aria-hidden="true" />
                                </summary>
                                <p>{exercise.answer}</p>
                            </details>
                        ))}
                    </div>
                </section>

                <section className={styles.challengeSection}>
                    <div className={styles.challengeIntro}>
                        <span className={styles.challengeIcon}>
                            <FiLayers aria-hidden="true" />
                        </span>
                        <p className={styles.eyebrow}>BUILD IT / MINI CHALLENGE</p>
                        <h2>Create a delete confirmation dialog.</h2>
                        <p>
                            Design a modal that confirms deletion of a draft. It needs a descriptive
                            title, a sentence that names the draft, a close action, a safe Cancel
                            action, and a distinct Delete action.
                        </p>
                    </div>
                    <div className={styles.challengeAnswer}>
                        <div className={styles.answerHeader}>
                            <span>ONE POSSIBLE ANSWER</span>
                            <FiCheckCircle aria-hidden="true" />
                        </div>
                        <ol>
                            <li>Open it with a button labeled Delete draft, not a link.</li>
                            <li>
                                Give the modal a unique id and connect the trigger with
                                data-bs-target.
                            </li>
                            <li>
                                Set aria-labelledby on the modal to the id of a heading such as
                                Delete this draft?
                            </li>
                            <li>
                                Explain the consequence in the body: This permanently deletes the
                                draft named Spring launch.
                            </li>
                            <li>
                                Put Cancel and Delete draft buttons in the footer. Use
                                data-bs-dismiss on Cancel.
                            </li>
                            <li>
                                Run the actual delete operation only after the user chooses Delete,
                                then close the modal when the operation succeeds.
                            </li>
                        </ol>
                        <p>
                            For a destructive action, make the consequence specific and let the safe
                            action remain easy to choose.
                        </p>
                    </div>
                </section>

                <section className={styles.summarySection}>
                    <div>
                        <p className={styles.eyebrow}>QUICK RECAP</p>
                        <h2>Keep the task focused and the exit obvious.</h2>
                    </div>
                    <ul>
                        <li>
                            <FiCheck aria-hidden="true" /> Use a modal for a focused task that
                            belongs on the current page.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Keep the trigger target and modal id
                            matched and unique.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Label the dialog with its visible title
                            and provide a clear close path.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Choose the size, centered, scrollable, or
                            fullscreen modifier for the content.
                        </li>
                        <li>
                            <FiCheck aria-hidden="true" /> Use one modal at a time and let Bootstrap
                            manage its backdrop and focus behavior.
                        </li>
                    </ul>
                </section>

                <nav className={styles.topicNav} aria-label="Component topic navigation">
                    <NavLink to="/components/list-group">
                        <span>
                            <small>PREVIOUS TOPIC</small>
                            <b>
                                <FiArrowRight aria-hidden="true" /> List group
                            </b>
                        </span>
                    </NavLink>
                    <NavLink to="/components/navbar">
                        <span>
                            <small>UP NEXT</small>
                            <b>
                                Navbar <FiArrowRight aria-hidden="true" />
                            </b>
                        </span>
                    </NavLink>
                </nav>
            </div>
        </article>
    );
};

export default ModalPage;
