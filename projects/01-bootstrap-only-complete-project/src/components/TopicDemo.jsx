import { useEffect, useRef, useState } from "react";
import {
    Carousel,
    Collapse,
    Dropdown,
    Modal,
    Offcanvas,
    Popover,
    ScrollSpy,
    Tab,
    Toast,
    Tooltip,
} from "bootstrap";

const alertExamples = [
    {
        variant: "primary",
        label: "Primary",
        title: "A helpful update",
        message: "Here is some important information to share.",
    },
    {
        variant: "secondary",
        label: "Secondary",
        title: "More details",
        message: "Use a neutral alert for supporting information.",
    },
    {
        variant: "success",
        label: "Success",
        title: "Changes saved",
        message: "Your work has been saved successfully.",
    },
    {
        variant: "danger",
        label: "Danger",
        title: "Something went wrong",
        message: "Check your details and try the action again.",
    },
    {
        variant: "warning",
        label: "Warning",
        title: "Action needed",
        message: "Review the highlighted details before continuing.",
    },
    {
        variant: "info",
        label: "Info",
        title: "Did you know?",
        message: "You can choose another button to preview a different alert.",
    },
];
const breadcrumbPages = ["Home", "Projects", "Bootstrap", "Components", "Breadcrumb demo"];
const cardExamples = [
    {
        id: "responsive",
        category: "Guide",
        title: "Responsive layouts",
        description: "Combine Bootstrap grid classes to arrange content across screen sizes.",
        tone: "primary",
    },
    {
        id: "utilities",
        category: "Note",
        title: "Utility classes",
        description: "Use small helper classes to adjust spacing, color, and alignment.",
        tone: "success",
    },
    {
        id: "components",
        category: "Guide",
        title: "Component patterns",
        description: "Group related content and actions into a clear card structure.",
        tone: "dark",
    },
];
const toastExamples = [
    {
        id: "saved",
        label: "Save complete",
        variant: "success",
        title: "Changes saved",
        message: "Your profile preferences are up to date.",
    },
    {
        id: "message",
        label: "New message",
        variant: "primary",
        title: "New message",
        message: "You have a new note in your project inbox.",
    },
    {
        id: "reminder",
        label: "Reminder",
        variant: "warning",
        title: "Review reminder",
        message: "Check the latest updates before you continue.",
    },
];

const ComponentDemo = ({ slug }) => {
    const carouselId = `demo-carousel-${slug}`;
    const modalId = `demo-modal-${slug}`;
    const offcanvasId = `demo-offcanvas-${slug}`;
    const collapseId = `demo-collapse-${slug}`;
    const toastRef = useRef(null);
    const demoRef = useRef(null);
    const tooltipTriggerRef = useRef(null);
    const dropdownTriggerRef = useRef(null);
    const popoverTriggerRef = useRef(null);
    const scrollspyContainerRef = useRef(null);
    const modalElementRef = useRef(null);
    const offcanvasElementRef = useRef(null);
    const navbarCollapseRef = useRef(null);
    const tablistRef = useRef(null);
    const [activeAlert, setActiveAlert] = useState(null);
    const [badgeCount, setBadgeCount] = useState(3);
    const [badgeVariant, setBadgeVariant] = useState("primary");
    const [breadcrumbPage, setBreadcrumbPage] = useState(3);
    const [paginationPage, setPaginationPage] = useState(1);
    const [placeholderLoading, setPlaceholderLoading] = useState(true);
    const [placeholderAnimation, setPlaceholderAnimation] = useState("glow");
    const [progressValue, setProgressValue] = useState(35);
    const [progressVariant, setProgressVariant] = useState("primary");
    const [progressAnimated, setProgressAnimated] = useState(true);
    const [spinnerLoading, setSpinnerLoading] = useState(false);
    const [spinnerStyle, setSpinnerStyle] = useState("border");
    const [spinnerNotice, setSpinnerNotice] = useState("Ready to simulate a request.");
    const [activeToast, setActiveToast] = useState(toastExamples[0]);
    const [tooltipOpen, setTooltipOpen] = useState(false);
    const [tooltipPlacement, setTooltipPlacement] = useState("top");
    const [tooltipActivation, setTooltipActivation] = useState("hover");
    const [buttonFeedback, setButtonFeedback] = useState("Choose a button to see its response.");
    const [isSaved, setIsSaved] = useState(false);
    const [buttonLoading, setButtonLoading] = useState(false);
    const [buttonGroupAlignment, setButtonGroupAlignment] = useState("center");
    const [buttonGroupView, setButtonGroupView] = useState("grid");
    const [dropdownSelection, setDropdownSelection] = useState("");
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [popoverOpen, setPopoverOpen] = useState(false);
    const [popoverPlacement, setPopoverPlacement] = useState("right");
    const [activeScrollSection, setActiveScrollSection] = useState("demo-scroll-one");
    const [modalOpen, setModalOpen] = useState(false);
    const [modalDigestEnabled, setModalDigestEnabled] = useState(true);
    const [modalFeedback, setModalFeedback] = useState("");
    const [offcanvasOpen, setOffcanvasOpen] = useState(false);
    const [offcanvasPlacement, setOffcanvasPlacement] = useState("end");
    const [offcanvasSection, setOffcanvasSection] = useState("Overview");
    const [navbarOpen, setNavbarOpen] = useState(false);
    const [navbarSection, setNavbarSection] = useState("Overview");
    const [selectedListItem, setSelectedListItem] = useState("overview");
    const [cardFilter, setCardFilter] = useState("All");
    const [savedCardIds, setSavedCardIds] = useState([]);
    const [selectedCard, setSelectedCard] = useState(null);
    const [carouselPaused, setCarouselPaused] = useState(false);
    const [closeButtonNotices, setCloseButtonNotices] = useState({ light: true, dark: true });
    const [collapseOpen, setCollapseOpen] = useState({});
    const [activeTab, setActiveTab] = useState("overview");
    const [tabsPresentation, setTabsPresentation] = useState("tabs");

    const toggleCollapsePanel = (panelId) => {
        const panel = demoRef.current?.querySelector(`#${panelId}`);
        if (!panel) return;

        const shouldShow = !panel.classList.contains("show");
        const collapse = Collapse.getOrCreateInstance(panel, { toggle: false });
        if (shouldShow) collapse.show();
        else collapse.hide();
        setCollapseOpen((openPanels) => ({ ...openPanels, [panelId]: shouldShow }));
    };

    const setAllCollapsePanels = (shouldShow) => {
        const panels = demoRef.current?.querySelectorAll(".collapse");
        if (!panels) return;

        const nextState = {};
        panels.forEach((panel) => {
            const collapse = Collapse.getOrCreateInstance(panel, { toggle: false });
            if (shouldShow) collapse.show();
            else collapse.hide();
            nextState[panel.id] = shouldShow;
        });
        setCollapseOpen(nextState);
    };

    const selectDropdownAction = (selection) => {
        setDropdownSelection(selection);
        if (dropdownTriggerRef.current)
            Dropdown.getOrCreateInstance(dropdownTriggerRef.current).hide();
    };

    const selectNavbarSection = (section) => {
        setNavbarSection(section);
        if (navbarCollapseRef.current)
            Collapse.getOrCreateInstance(navbarCollapseRef.current, { toggle: false }).hide();
    };

    const showToastExample = (example) => {
        setActiveToast(example);
        if (toastRef.current)
            Toast.getOrCreateInstance(toastRef.current, { autohide: true, delay: 4000 }).show();
    };

    useEffect(() => {
        const root = demoRef.current;
        if (!root) return undefined;

        const instances = [];
        if (slug === "tooltips" && tooltipTriggerRef.current) {
            const trigger = tooltipTriggerRef.current;
            const onShown = () => setTooltipOpen(true);
            const onHidden = () => setTooltipOpen(false);
            trigger.addEventListener("shown.bs.tooltip", onShown);
            trigger.addEventListener("hidden.bs.tooltip", onHidden);
            instances.push(
                Tooltip.getOrCreateInstance(trigger, {
                    placement: tooltipPlacement,
                    title: "A short hint appears beside this control.",
                    trigger: tooltipActivation,
                }),
            );
            return () => {
                trigger.removeEventListener("shown.bs.tooltip", onShown);
                trigger.removeEventListener("hidden.bs.tooltip", onHidden);
                instances.forEach((instance) => instance.dispose());
            };
        }
        if (slug === "popovers" && popoverTriggerRef.current) {
            const trigger = popoverTriggerRef.current;
            const onShown = () => setPopoverOpen(true);
            const onHidden = () => setPopoverOpen(false);
            trigger.addEventListener("shown.bs.popover", onShown);
            trigger.addEventListener("hidden.bs.popover", onHidden);
            instances.push(
                Popover.getOrCreateInstance(trigger, {
                    placement: popoverPlacement,
                    trigger: "manual",
                }),
            );
            return () => {
                trigger.removeEventListener("shown.bs.popover", onShown);
                trigger.removeEventListener("hidden.bs.popover", onHidden);
                instances.forEach((instance) => instance.dispose());
            };
        }
        if (slug === "scrollspy" && scrollspyContainerRef.current) {
            const element = scrollspyContainerRef.current;
            if (window.location.hash.startsWith("#demo-scroll-")) {
                window.history.replaceState(
                    window.history.state,
                    "",
                    `${window.location.pathname}${window.location.search}`,
                );
                window.scrollTo({ top: 0, behavior: "auto" });
            }
            const onActivate = (event) => {
                const href = event.relatedTarget?.getAttribute("href");
                if (href?.startsWith("#")) setActiveScrollSection(href.slice(1));
            };
            element.addEventListener("activate.bs.scrollspy", onActivate);
            const scrollspy = ScrollSpy.getOrCreateInstance(element, {
                target: "#demo-scrollspy-nav",
                rootMargin: "0px 0px -75%",
            });
            scrollspy.refresh();
            instances.push(scrollspy);
            return () => {
                element.removeEventListener("activate.bs.scrollspy", onActivate);
                instances.forEach((instance) => instance.dispose());
            };
        }
        if (slug === "carousel") {
            root.querySelectorAll(".carousel").forEach((element) => {
                const carousel = Carousel.getOrCreateInstance(element);
                if (carouselPaused) carousel.pause();
                else carousel.cycle();
                instances.push(carousel);
            });
        }
        if (slug === "modal" && modalElementRef.current) {
            const element = modalElementRef.current;
            const onShown = () => setModalOpen(true);
            const onHidden = () => setModalOpen(false);
            element.addEventListener("shown.bs.modal", onShown);
            element.addEventListener("hidden.bs.modal", onHidden);
            instances.push(Modal.getOrCreateInstance(element));
            return () => {
                element.removeEventListener("shown.bs.modal", onShown);
                element.removeEventListener("hidden.bs.modal", onHidden);
                instances.forEach((instance) => instance.dispose());
            };
        }
        if (slug === "offcanvas" && offcanvasElementRef.current) {
            const element = offcanvasElementRef.current;
            const onShown = () => setOffcanvasOpen(true);
            const onHidden = () => setOffcanvasOpen(false);
            element.addEventListener("shown.bs.offcanvas", onShown);
            element.addEventListener("hidden.bs.offcanvas", onHidden);
            instances.push(Offcanvas.getOrCreateInstance(element));
            return () => {
                element.removeEventListener("shown.bs.offcanvas", onShown);
                element.removeEventListener("hidden.bs.offcanvas", onHidden);
                instances.forEach((instance) => instance.dispose());
            };
        }
        if (slug === "navbar" && navbarCollapseRef.current) {
            const element = navbarCollapseRef.current;
            const onShown = () => setNavbarOpen(true);
            const onHidden = () => setNavbarOpen(false);
            element.addEventListener("shown.bs.collapse", onShown);
            element.addEventListener("hidden.bs.collapse", onHidden);
            instances.push(Collapse.getOrCreateInstance(element, { toggle: false }));
            return () => {
                element.removeEventListener("shown.bs.collapse", onShown);
                element.removeEventListener("hidden.bs.collapse", onHidden);
                instances.forEach((instance) => instance.dispose());
            };
        }
        if (slug === "dropdowns" && dropdownTriggerRef.current) {
            const trigger = dropdownTriggerRef.current;
            const onShown = () => setDropdownOpen(true);
            const onHidden = () => setDropdownOpen(false);
            trigger.addEventListener("shown.bs.dropdown", onShown);
            trigger.addEventListener("hidden.bs.dropdown", onHidden);
            instances.push(Dropdown.getOrCreateInstance(trigger));
            return () => {
                trigger.removeEventListener("shown.bs.dropdown", onShown);
                trigger.removeEventListener("hidden.bs.dropdown", onHidden);
                instances.forEach((instance) => instance.dispose());
            };
        }
        if (slug === "navs-and-tabs" && tablistRef.current) {
            const triggers = [...tablistRef.current.querySelectorAll('[role="tab"]')];
            const onShown = (event) => setActiveTab(event.currentTarget.dataset.tabKey);
            triggers.forEach((trigger) => {
                trigger.addEventListener("shown.bs.tab", onShown);
                instances.push(Tab.getOrCreateInstance(trigger));
            });
            return () => {
                triggers.forEach((trigger) => trigger.removeEventListener("shown.bs.tab", onShown));
                instances.forEach((instance) => instance.dispose());
            };
        }

        return () => instances.forEach((instance) => instance.dispose());
    }, [slug, carouselPaused, popoverPlacement, tooltipPlacement, tooltipActivation]);

    useEffect(() => {
        if (slug !== "spinners" || !spinnerLoading) return undefined;

        const timeout = window.setTimeout(() => {
            setSpinnerLoading(false);
            setSpinnerNotice("Request completed successfully.");
        }, 1800);
        return () => window.clearTimeout(timeout);
    }, [slug, spinnerLoading]);

    if (slug === "accordion")
        return (
            <div className="accordion" id="demoAccordion">
                {[
                    "Choose a clear question",
                    "Write a focused answer",
                    "Keep the group related",
                ].map((title, index) => (
                    <div className="accordion-item" key={title}>
                        <h3 className="accordion-header" id={`demo-accordion-heading-${index}`}>
                            <button
                                className={`accordion-button ${index ? "collapsed" : ""}`}
                                type="button"
                                data-bs-toggle="collapse"
                                data-bs-target={`#demo-accordion-${index}`}
                                aria-expanded={!index}
                                aria-controls={`demo-accordion-${index}`}
                            >
                                {title}
                            </button>
                        </h3>
                        <div
                            id={`demo-accordion-${index}`}
                            className={`accordion-collapse collapse ${index ? "" : "show"}`}
                            aria-labelledby={`demo-accordion-heading-${index}`}
                            data-bs-parent="#demoAccordion"
                        >
                            <div className="accordion-body">
                                Bootstrap handles the disclosure state, keyboard behavior, and
                                transition for this panel.
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        );
    if (slug === "alerts")
        return (
            <div className="vstack gap-4" id="alerts-demo">
                <div>
                    <p className="fw-semibold mb-2">Choose an alert variant</p>
                    <div
                        className="d-flex flex-wrap gap-2"
                        role="group"
                        aria-label="Alert variants"
                    >
                        {alertExamples.map((example) => (
                            <button
                                aria-pressed={activeAlert?.variant === example.variant}
                                className={`btn btn-outline-${example.variant} ${example.variant === "warning" ? "text-dark" : ""}`}
                                key={example.variant}
                                onClick={() => setActiveAlert(example)}
                                type="button"
                            >
                                {example.label}
                            </button>
                        ))}
                    </div>
                </div>
                <div aria-live="polite">
                    {activeAlert ? (
                        <div
                            className={`alert alert-${activeAlert.variant} alert-dismissible fade show mb-0`}
                            key={activeAlert.variant}
                            role="alert"
                        >
                            <h3 className="h6 alert-heading">{activeAlert.title}</h3>
                            <p className="mb-0">{activeAlert.message}</p>
                            <button
                                className="btn-close"
                                onClick={() => setActiveAlert(null)}
                                type="button"
                                aria-label="Dismiss alert"
                            />
                        </div>
                    ) : (
                        <p className="text-secondary border rounded p-3 mb-0">
                            Choose a button to see its Bootstrap alert.
                        </p>
                    )}
                </div>
            </div>
        );
    if (slug === "badge")
        return (
            <div className="vstack gap-4">
                <section
                    className="border rounded-3 p-3 p-md-4"
                    aria-labelledby="badge-count-title"
                >
                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
                        <div>
                            <p className="small text-secondary mb-1">LIVE NOTIFICATION COUNT</p>
                            <h3 className="h4 mb-0" id="badge-count-title">
                                Inbox{" "}
                                <span className={`badge text-bg-${badgeVariant} ms-1`}>
                                    {badgeCount}
                                </span>
                            </h3>
                        </div>
                        <button
                            className="btn btn-outline-secondary position-relative"
                            type="button"
                        >
                            Notifications
                            <span
                                className={`position-absolute top-0 start-100 translate-middle badge rounded-pill text-bg-${badgeVariant}`}
                            >
                                {badgeCount}
                                <span className="visually-hidden">unread notifications</span>
                            </span>
                        </button>
                    </div>
                    <div
                        className="d-flex flex-wrap gap-2"
                        role="group"
                        aria-label="Change notification count"
                    >
                        <button
                            className="btn btn-primary"
                            onClick={() => setBadgeCount((count) => count + 1)}
                            type="button"
                        >
                            Add notification
                        </button>
                        <button
                            className="btn btn-outline-secondary"
                            disabled={badgeCount === 0}
                            onClick={() => setBadgeCount((count) => Math.max(0, count - 1))}
                            type="button"
                        >
                            Mark one read
                        </button>
                        <button
                            className="btn btn-outline-danger"
                            disabled={badgeCount === 0}
                            onClick={() => setBadgeCount(0)}
                            type="button"
                        >
                            Clear all
                        </button>
                    </div>
                </section>
                <section aria-labelledby="badge-variant-title">
                    <h3 className="h6 fw-semibold mb-2" id="badge-variant-title">
                        Choose a badge variant
                    </h3>
                    <div
                        className="d-flex flex-wrap gap-2"
                        role="group"
                        aria-label="Badge color variants"
                    >
                        {["primary", "secondary", "success", "danger", "warning", "info"].map(
                            (variant) => (
                                <button
                                    aria-pressed={badgeVariant === variant}
                                    className={`btn btn-outline-${variant} ${variant === "warning" ? "text-dark" : ""}`}
                                    key={variant}
                                    onClick={() => setBadgeVariant(variant)}
                                    type="button"
                                >
                                    {variant[0].toUpperCase() + variant.slice(1)}{" "}
                                    <span className={`badge text-bg-${variant} ms-1`}>
                                        {badgeCount}
                                    </span>
                                </button>
                            ),
                        )}
                    </div>
                </section>
            </div>
        );
    if (slug === "breadcrumb")
        return (
            <div className="vstack gap-4">
                <section aria-labelledby="breadcrumb-destination-title">
                    <h3 className="h6 fw-semibold mb-2" id="breadcrumb-destination-title">
                        Choose a destination
                    </h3>
                    <div
                        className="d-flex flex-wrap gap-2"
                        role="group"
                        aria-label="Breadcrumb destinations"
                    >
                        {breadcrumbPages.map((page, index) => (
                            <button
                                aria-pressed={breadcrumbPage === index}
                                className={`btn btn-sm ${breadcrumbPage === index ? "btn-primary" : "btn-outline-secondary"}`}
                                key={page}
                                onClick={() => setBreadcrumbPage(index)}
                                type="button"
                            >
                                {page}
                            </button>
                        ))}
                    </div>
                </section>
                <nav aria-label="Breadcrumb example">
                    <ol className="breadcrumb mb-0">
                        {breadcrumbPages.slice(0, breadcrumbPage + 1).map((page, index) => (
                            <li
                                className={`breadcrumb-item ${index === breadcrumbPage ? "active" : ""}`}
                                key={page}
                                aria-current={index === breadcrumbPage ? "page" : undefined}
                            >
                                {index === breadcrumbPage ? (
                                    page
                                ) : (
                                    <a
                                        href="#breadcrumb-current-page"
                                        onClick={(event) => {
                                            event.preventDefault();
                                            setBreadcrumbPage(index);
                                        }}
                                    >
                                        {page}
                                    </a>
                                )}
                            </li>
                        ))}
                    </ol>
                </nav>
                <div
                    className="border rounded-3 p-3 p-md-4"
                    id="breadcrumb-current-page"
                    aria-live="polite"
                >
                    <p className="small text-secondary text-uppercase mb-1">Current location</p>
                    <h3 className="h5 mb-0">{breadcrumbPages[breadcrumbPage]}</h3>
                </div>
            </div>
        );
    if (slug === "buttons")
        return (
            <div className="vstack gap-4">
                <section aria-labelledby="button-variants-title">
                    <h3 className="h6 fw-semibold mb-2" id="button-variants-title">
                        Button variants
                    </h3>
                    <div className="d-flex flex-wrap align-items-center gap-2">
                        <button
                            className="btn btn-primary"
                            onClick={() => setButtonFeedback("Primary action selected.")}
                            type="button"
                        >
                            Primary
                        </button>
                        <button
                            className="btn btn-outline-secondary"
                            onClick={() => setButtonFeedback("Secondary action selected.")}
                            type="button"
                        >
                            Secondary
                        </button>
                        <button
                            className="btn btn-success"
                            onClick={() => setButtonFeedback("Changes confirmed.")}
                            type="button"
                        >
                            Confirm
                        </button>
                        <button
                            className="btn btn-danger"
                            onClick={() =>
                                setButtonFeedback("Delete action selected; no data was removed.")
                            }
                            type="button"
                        >
                            Delete
                        </button>
                        <button
                            className="btn btn-link"
                            onClick={() => setButtonFeedback("The link-style button was selected.")}
                            type="button"
                        >
                            Text action
                        </button>
                        <button
                            aria-pressed={isSaved}
                            className={`btn ${isSaved ? "btn-warning" : "btn-outline-warning text-dark"}`}
                            onClick={() => {
                                setIsSaved((saved) => !saved);
                                setButtonFeedback(
                                    isSaved
                                        ? "Item removed from saved items."
                                        : "Item added to saved items.",
                                );
                            }}
                            type="button"
                        >
                            {isSaved ? "Saved" : "Save item"}
                        </button>
                        <button
                            className="btn btn-dark btn-lg"
                            onClick={() => setButtonFeedback("Large button action selected.")}
                            type="button"
                        >
                            Large action
                        </button>
                        <button className="btn btn-secondary" disabled type="button">
                            Disabled
                        </button>
                    </div>
                </section>
                <section aria-labelledby="button-loading-title">
                    <h3 className="h6 fw-semibold mb-2" id="button-loading-title">
                        Loading state
                    </h3>
                    <button
                        className="btn btn-primary"
                        disabled={buttonLoading}
                        onClick={() => setButtonLoading(true)}
                        type="button"
                    >
                        {buttonLoading && (
                            <span
                                className="spinner-border spinner-border-sm me-2"
                                aria-hidden="true"
                            />
                        )}
                        {buttonLoading ? "Working…" : "Start action"}
                    </button>
                    <button
                        className="btn btn-link"
                        disabled={!buttonLoading}
                        onClick={() => setButtonLoading(false)}
                        type="button"
                    >
                        Reset
                    </button>
                </section>
                <p className="alert alert-light border mb-0" role="status" aria-live="polite">
                    {buttonFeedback}
                </p>
            </div>
        );
    if (slug === "button-group")
        return (
            <div className="vstack gap-4">
                <section aria-labelledby="button-group-align-title">
                    <h3 className="h6 fw-semibold mb-2" id="button-group-align-title">
                        Text alignment
                    </h3>
                    <div className="btn-group mb-3" role="group" aria-label="Choose text alignment">
                        {["left", "center", "right"].map((alignment) => (
                            <button
                                aria-pressed={buttonGroupAlignment === alignment}
                                className={`btn btn-outline-primary ${buttonGroupAlignment === alignment ? "active" : ""}`}
                                key={alignment}
                                onClick={() => setButtonGroupAlignment(alignment)}
                                type="button"
                            >
                                {alignment[0].toUpperCase() + alignment.slice(1)}
                            </button>
                        ))}
                    </div>
                    <div
                        className={`border rounded p-3 text-${buttonGroupAlignment}`}
                        aria-live="polite"
                    >
                        The selected button controls this text alignment.
                    </div>
                </section>
                <section aria-labelledby="button-group-view-title">
                    <h3 className="h6 fw-semibold mb-2" id="button-group-view-title">
                        Choose a layout
                    </h3>
                    <div className="btn-group mb-3" role="group" aria-label="Choose preview layout">
                        <input
                            className="btn-check"
                            type="radio"
                            name="demo-view"
                            id="demo-grid"
                            checked={buttonGroupView === "grid"}
                            onChange={() => setButtonGroupView("grid")}
                        />
                        <label className="btn btn-outline-dark" htmlFor="demo-grid">
                            Grid
                        </label>
                        <input
                            className="btn-check"
                            type="radio"
                            name="demo-view"
                            id="demo-list"
                            checked={buttonGroupView === "list"}
                            onChange={() => setButtonGroupView("list")}
                        />
                        <label className="btn btn-outline-dark" htmlFor="demo-list">
                            List
                        </label>
                    </div>
                    <div
                        className={
                            buttonGroupView === "grid"
                                ? "row row-cols-1 row-cols-md-3 g-2"
                                : "vstack gap-2"
                        }
                        aria-live="polite"
                    >
                        {["Overview", "Activity", "Settings"].map((item) => (
                            <div className={buttonGroupView === "grid" ? "col" : ""} key={item}>
                                <div className="border rounded p-3">{item}</div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        );
    if (slug === "cards") {
        const visibleCards =
            cardFilter === "All"
                ? cardExamples
                : cardExamples.filter((card) => card.category === cardFilter);

        return (
            <div className="vstack gap-4">
                <section aria-labelledby="card-filter-title">
                    <h3 className="h6 fw-semibold mb-2" id="card-filter-title">
                        Filter the cards
                    </h3>
                    <div
                        className="d-flex flex-wrap gap-2"
                        role="group"
                        aria-label="Filter cards by category"
                    >
                        {["All", "Guide", "Note"].map((category) => (
                            <button
                                aria-pressed={cardFilter === category}
                                className={`btn btn-sm ${cardFilter === category ? "btn-primary" : "btn-outline-secondary"}`}
                                key={category}
                                onClick={() => setCardFilter(category)}
                                type="button"
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </section>
                <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3" aria-live="polite">
                    {visibleCards.map((card) => {
                        const isSaved = savedCardIds.includes(card.id);
                        return (
                            <div className="col" key={card.id}>
                                <article className="card h-100">
                                    <div
                                        className={`ratio ratio-16x9 bg-${card.tone}-subtle d-flex align-items-center justify-content-center`}
                                    >
                                        <span className={`text-${card.tone} fw-semibold`}>
                                            {card.category} preview
                                        </span>
                                    </div>
                                    <div className="card-body">
                                        <span className={`badge text-bg-${card.tone} mb-2`}>
                                            {card.category}
                                        </span>
                                        <h3 className="h5 card-title">{card.title}</h3>
                                        <p className="card-text">{card.description}</p>
                                        <div className="d-flex flex-wrap gap-2">
                                            <button
                                                className="btn btn-primary btn-sm"
                                                onClick={() => setSelectedCard(card)}
                                                type="button"
                                            >
                                                View details
                                            </button>
                                            <button
                                                aria-pressed={isSaved}
                                                className={`btn btn-sm ${isSaved ? "btn-success" : "btn-outline-secondary"}`}
                                                onClick={() =>
                                                    setSavedCardIds((ids) =>
                                                        isSaved
                                                            ? ids.filter((id) => id !== card.id)
                                                            : [...ids, card.id],
                                                    )
                                                }
                                                type="button"
                                            >
                                                {isSaved ? "Saved" : "Save"}
                                            </button>
                                        </div>
                                    </div>
                                    <div className="card-footer small text-secondary">
                                        Bootstrap card · {card.category}
                                    </div>
                                </article>
                            </div>
                        );
                    })}
                </div>
                {selectedCard && (
                    <div className="alert alert-info mb-0" role="status" aria-live="polite">
                        <strong>{selectedCard.title}:</strong> {selectedCard.description}
                        <button
                            className="btn-close"
                            type="button"
                            onClick={() => setSelectedCard(null)}
                            aria-label="Close details"
                        />
                    </div>
                )}
            </div>
        );
    }
    if (slug === "carousel")
        return (
            <div className="vstack gap-3" ref={demoRef}>
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
                    <p className="small text-secondary mb-0">
                        Use the arrows or indicators to move between slides.
                    </p>
                    <button
                        className="btn btn-sm btn-outline-secondary"
                        type="button"
                        aria-pressed={carouselPaused}
                        onClick={() => setCarouselPaused((paused) => !paused)}
                    >
                        {carouselPaused ? "Resume rotation" : "Pause rotation"}
                    </button>
                </div>
                <div
                    id={carouselId}
                    className="carousel slide"
                    data-bs-ride="carousel"
                    data-bs-interval="4000"
                >
                    <div className="carousel-indicators">
                        <button
                            type="button"
                            data-bs-target={`#${carouselId}`}
                            data-bs-slide-to="0"
                            className="active"
                            aria-current="true"
                            aria-label="Slide 1"
                        />
                        <button
                            type="button"
                            data-bs-target={`#${carouselId}`}
                            data-bs-slide-to="1"
                            aria-label="Slide 2"
                        />
                        <button
                            type="button"
                            data-bs-target={`#${carouselId}`}
                            data-bs-slide-to="2"
                            aria-label="Slide 3"
                        />
                    </div>
                    <div className="carousel-inner rounded-3">
                        <div className="carousel-item active">
                            <div
                                className="d-flex align-items-center justify-content-center bg-primary text-white"
                                style={{ minHeight: "260px" }}
                            >
                                <div className="text-center">
                                    <span className="badge text-bg-light text-primary mb-2">
                                        01 / 03
                                    </span>
                                    <h3 className="h2">First slide</h3>
                                    <p className="mb-0">Pair imagery with a short message.</p>
                                </div>
                            </div>
                        </div>
                        <div className="carousel-item">
                            <div
                                className="d-flex align-items-center justify-content-center bg-success text-white"
                                style={{ minHeight: "260px" }}
                            >
                                <div className="text-center">
                                    <span className="badge text-bg-light text-success mb-2">
                                        02 / 03
                                    </span>
                                    <h3 className="h2">Second slide</h3>
                                    <p className="mb-0">Indicators show the current position.</p>
                                </div>
                            </div>
                        </div>
                        <div className="carousel-item">
                            <div
                                className="d-flex align-items-center justify-content-center bg-dark text-white"
                                style={{ minHeight: "260px" }}
                            >
                                <div className="text-center">
                                    <span className="badge text-bg-light text-dark mb-2">
                                        03 / 03
                                    </span>
                                    <h3 className="h2">Third slide</h3>
                                    <p className="mb-0">
                                        Controls let visitors move at their pace.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <button
                        className="carousel-control-prev"
                        type="button"
                        data-bs-target={`#${carouselId}`}
                        data-bs-slide="prev"
                    >
                        <span className="carousel-control-prev-icon" aria-hidden="true" />
                        <span className="visually-hidden">Previous</span>
                    </button>
                    <button
                        className="carousel-control-next"
                        type="button"
                        data-bs-target={`#${carouselId}`}
                        data-bs-slide="next"
                    >
                        <span className="carousel-control-next-icon" aria-hidden="true" />
                        <span className="visually-hidden">Next</span>
                    </button>
                </div>
            </div>
        );
    if (slug === "close-button")
        return (
            <div className="vstack gap-3">
                {closeButtonNotices.light ? (
                    <div
                        className="d-flex justify-content-between align-items-center gap-3 border rounded p-3"
                        role="status"
                    >
                        <span>Dismissible notice on a light surface.</span>
                        <button
                            className="btn-close flex-shrink-0"
                            onClick={() =>
                                setCloseButtonNotices((notices) => ({ ...notices, light: false }))
                            }
                            type="button"
                            aria-label="Close light notice"
                        />
                    </div>
                ) : (
                    <button
                        className="btn btn-outline-secondary align-self-start"
                        onClick={() =>
                            setCloseButtonNotices((notices) => ({ ...notices, light: true }))
                        }
                        type="button"
                    >
                        Restore light notice
                    </button>
                )}
                {closeButtonNotices.dark ? (
                    <div
                        className="d-flex justify-content-between align-items-center gap-3 bg-dark text-white rounded p-3"
                        role="status"
                    >
                        <span>Close button on a dark surface.</span>
                        <button
                            className="btn-close btn-close-white flex-shrink-0"
                            onClick={() =>
                                setCloseButtonNotices((notices) => ({ ...notices, dark: false }))
                            }
                            type="button"
                            aria-label="Close dark notice"
                        />
                    </div>
                ) : (
                    <button
                        className="btn btn-outline-dark align-self-start"
                        onClick={() =>
                            setCloseButtonNotices((notices) => ({ ...notices, dark: true }))
                        }
                        type="button"
                    >
                        Restore dark notice
                    </button>
                )}
            </div>
        );
    if (slug === "collapse")
        return (
            <div className="vstack gap-3" ref={demoRef}>
                <div
                    className="d-flex flex-wrap gap-2"
                    role="group"
                    aria-label="Control all collapse panels"
                >
                    <button
                        className="btn btn-sm btn-primary"
                        onClick={() => setAllCollapsePanels(true)}
                        type="button"
                    >
                        Show all
                    </button>
                    <button
                        className="btn btn-sm btn-outline-secondary"
                        onClick={() => setAllCollapsePanels(false)}
                        type="button"
                    >
                        Hide all
                    </button>
                </div>
                <section className="card">
                    <div className="card-header d-flex align-items-center justify-content-between gap-3">
                        <h3 className="h6 mb-0">What does Collapse do?</h3>
                        <button
                            className="btn btn-sm btn-outline-primary"
                            type="button"
                            onClick={() => toggleCollapsePanel(collapseId)}
                            aria-expanded={Boolean(collapseOpen[collapseId])}
                            aria-controls={collapseId}
                        >
                            Toggle
                        </button>
                    </div>
                    <div className="collapse" id={collapseId}>
                        <div className="card-body">
                            Bootstrap Collapse shows or hides content with a transition and updates
                            the trigger's expanded state.
                        </div>
                    </div>
                </section>
                <section className="card">
                    <div className="card-header d-flex align-items-center justify-content-between gap-3">
                        <h3 className="h6 mb-0">When should I use it?</h3>
                        <button
                            className="btn btn-sm btn-outline-primary"
                            type="button"
                            onClick={() => toggleCollapsePanel(`${collapseId}-usage`)}
                            aria-expanded={Boolean(collapseOpen[`${collapseId}-usage`])}
                            aria-controls={`${collapseId}-usage`}
                        >
                            Toggle
                        </button>
                    </div>
                    <div className="collapse" id={`${collapseId}-usage`}>
                        <div className="card-body">
                            Use it to reveal secondary details on demand while keeping the initial
                            view compact.
                        </div>
                    </div>
                </section>
            </div>
        );
    if (slug === "dropdowns")
        return (
            <div className="vstack align-items-start gap-3">
                <div className="dropdown">
                    <button
                        id={`dropdown-trigger-${slug}`}
                        ref={dropdownTriggerRef}
                        className="btn btn-primary dropdown-toggle"
                        type="button"
                        onClick={() =>
                            Dropdown.getOrCreateInstance(dropdownTriggerRef.current).toggle()
                        }
                        aria-expanded={dropdownOpen}
                        aria-controls={`dropdown-menu-${slug}`}
                    >
                        {dropdownSelection || "Choose an action"}
                    </button>
                    <ul
                        className="dropdown-menu"
                        id={`dropdown-menu-${slug}`}
                        aria-labelledby={`dropdown-trigger-${slug}`}
                    >
                        <li>
                            <button
                                className="dropdown-item"
                                onClick={() => selectDropdownAction("Edit profile selected")}
                                type="button"
                            >
                                Edit profile
                            </button>
                        </li>
                        <li>
                            <button
                                className="dropdown-item"
                                onClick={() => selectDropdownAction("Copy link selected")}
                                type="button"
                            >
                                Copy link
                            </button>
                        </li>
                        <li>
                            <hr className="dropdown-divider" />
                        </li>
                        <li>
                            <button
                                className="dropdown-item text-danger"
                                onClick={() => selectDropdownAction("Archive selected")}
                                type="button"
                            >
                                Archive
                            </button>
                        </li>
                    </ul>
                </div>
                <p className="alert alert-info mb-0" role="status" aria-live="polite">
                    {dropdownSelection
                        ? `Action: ${dropdownSelection}.`
                        : "Choose a menu item to see the selected action."}
                </p>
            </div>
        );
    if (slug === "list-group") {
        const listItems = [
            {
                id: "overview",
                label: "Overview",
                description: "A summary of your workspace and recent activity.",
                badge: "4",
            },
            {
                id: "updates",
                label: "Updates",
                description: "The latest changes from your team and projects.",
                badge: "2 new",
            },
            {
                id: "settings",
                label: "Settings",
                description: "Manage preferences for this workspace.",
            },
        ];
        const activeItem = listItems.find((item) => item.id === selectedListItem);

        return (
            <div className="row g-3">
                <nav className="col-12 col-md-5" aria-label="Workspace sections">
                    <div className="list-group">
                        {listItems.map((item) => (
                            <button
                                aria-current={selectedListItem === item.id ? "true" : undefined}
                                aria-pressed={selectedListItem === item.id}
                                className={`list-group-item list-group-item-action d-flex align-items-center justify-content-between gap-3 ${selectedListItem === item.id ? "active" : ""}`}
                                key={item.id}
                                onClick={() => setSelectedListItem(item.id)}
                                type="button"
                            >
                                <span>{item.label}</span>
                                {item.badge && (
                                    <span
                                        className={`badge rounded-pill ${selectedListItem === item.id ? "text-bg-light text-primary" : "text-bg-secondary"}`}
                                    >
                                        {item.badge}
                                    </span>
                                )}
                            </button>
                        ))}
                        <button
                            className="list-group-item list-group-item-action"
                            disabled
                            type="button"
                        >
                            Unavailable item
                        </button>
                    </div>
                </nav>
                <section
                    className="col-12 col-md-7"
                    aria-live="polite"
                    aria-labelledby="list-group-preview-title"
                >
                    <div className="card h-100">
                        <div className="card-body">
                            <p className="small text-secondary text-uppercase mb-2">
                                Selected section
                            </p>
                            <h3 className="h5 card-title" id="list-group-preview-title">
                                {activeItem?.label}
                            </h3>
                            <p className="card-text mb-0">{activeItem?.description}</p>
                        </div>
                        <div className="card-footer small text-secondary">
                            The preview updates when you select a list item.
                        </div>
                    </div>
                </section>
            </div>
        );
    }
    if (slug === "modal")
        return (
            <div className="vstack align-items-start gap-3">
                <button
                    className="btn btn-primary"
                    onClick={() => Modal.getOrCreateInstance(modalElementRef.current).show()}
                    type="button"
                    aria-expanded={modalOpen}
                >
                    Open example dialog
                </button>
                {modalFeedback && (
                    <p className="alert alert-success mb-0" role="status" aria-live="polite">
                        {modalFeedback}
                    </p>
                )}
                <div
                    ref={modalElementRef}
                    className="modal fade"
                    id={modalId}
                    tabIndex="-1"
                    aria-labelledby={`${modalId}-title`}
                    aria-hidden={!modalOpen}
                >
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h3 className="modal-title h5" id={`${modalId}-title`}>
                                    Update your preferences
                                </h3>
                                <button
                                    className="btn-close"
                                    onClick={() =>
                                        Modal.getOrCreateInstance(modalElementRef.current).hide()
                                    }
                                    type="button"
                                    aria-label="Close"
                                />
                            </div>
                            <div className="modal-body">
                                <p>Choose whether to receive a weekly summary of your activity.</p>
                                <div className="form-check">
                                    <input
                                        className="form-check-input"
                                        id={`${modalId}-digest`}
                                        type="checkbox"
                                        checked={modalDigestEnabled}
                                        onChange={(event) =>
                                            setModalDigestEnabled(event.target.checked)
                                        }
                                    />
                                    <label
                                        className="form-check-label"
                                        htmlFor={`${modalId}-digest`}
                                    >
                                        Email me a weekly summary
                                    </label>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button
                                    className="btn btn-outline-secondary"
                                    onClick={() =>
                                        Modal.getOrCreateInstance(modalElementRef.current).hide()
                                    }
                                    type="button"
                                >
                                    Cancel
                                </button>
                                <button
                                    className="btn btn-primary"
                                    onClick={() => {
                                        setModalFeedback(
                                            modalDigestEnabled
                                                ? "Weekly summary enabled."
                                                : "Weekly summary disabled.",
                                        );
                                        Modal.getOrCreateInstance(modalElementRef.current).hide();
                                    }}
                                    type="button"
                                >
                                    Save preferences
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    if (slug === "navbar")
        return (
            <div className="vstack gap-3">
                <nav
                    className="navbar bg-body-tertiary rounded px-3"
                    aria-label="Example project navigation"
                >
                    <a
                        className="navbar-brand fw-semibold"
                        href="#navbar-preview"
                        onClick={(event) => {
                            event.preventDefault();
                            selectNavbarSection("Overview");
                        }}
                    >
                        Field Notes
                    </a>
                    <button
                        className="navbar-toggler"
                        type="button"
                        onClick={() =>
                            Collapse.getOrCreateInstance(navbarCollapseRef.current, {
                                toggle: false,
                            }).toggle()
                        }
                        aria-controls="demoNavbarLinks"
                        aria-expanded={navbarOpen}
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon" />
                    </button>
                    <div
                        className="collapse navbar-collapse"
                        id="demoNavbarLinks"
                        ref={navbarCollapseRef}
                    >
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            {["Overview", "Journal", "About"].map((section) => (
                                <li className="nav-item" key={section}>
                                    <a
                                        className={`nav-link ${navbarSection === section ? "active" : ""}`}
                                        aria-current={
                                            navbarSection === section ? "page" : undefined
                                        }
                                        href="#navbar-preview"
                                        onClick={(event) => {
                                            event.preventDefault();
                                            selectNavbarSection(section);
                                        }}
                                    >
                                        {section}
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <button
                            className="btn btn-primary btn-sm"
                            onClick={() => selectNavbarSection("Updates requested")}
                            type="button"
                        >
                            Get updates
                        </button>
                    </div>
                </nav>
                <section className="card" id="navbar-preview" aria-live="polite">
                    <div className="card-body">
                        <p className="small text-secondary text-uppercase mb-1">
                            Selected navigation item
                        </p>
                        <h3 className="h5 mb-0">{navbarSection}</h3>
                    </div>
                </section>
            </div>
        );
    if (slug === "navs-and-tabs") {
        const tabItems = [
            {
                key: "overview",
                label: "Overview",
                content:
                    "Use tabs when the content belongs to one focused view. Bootstrap manages the active tab, panel visibility, and keyboard interactions.",
            },
            {
                key: "details",
                label: "Details",
                content:
                    "Keep each panel concise and related to its tab label. The same navigation can use the nav-tabs or nav-pills presentation.",
            },
            {
                key: "reviews",
                label: "Reviews",
                content:
                    "Use the tab pattern only when switching views helps comprehension. Every tab should have a clear, accessible name.",
            },
        ];
        return (
            <div className="vstack gap-3">
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
                    <p className="fw-semibold mb-0">Choose a navigation style</p>
                    <div
                        className="btn-group btn-group-sm"
                        role="group"
                        aria-label="Tab presentation"
                    >
                        {["tabs", "pills"].map((style) => (
                            <button
                                aria-pressed={tabsPresentation === style}
                                className={`btn ${tabsPresentation === style ? "btn-primary" : "btn-outline-primary"}`}
                                key={style}
                                onClick={() => setTabsPresentation(style)}
                                type="button"
                            >
                                {style === "tabs" ? "Tabs" : "Pills"}
                            </button>
                        ))}
                    </div>
                </div>
                <ul
                    className={`nav ${tabsPresentation === "tabs" ? "nav-tabs" : "nav-pills"}`}
                    ref={tablistRef}
                    role="tablist"
                    aria-label="Example content"
                >
                    {tabItems.map((item) => (
                        <li className="nav-item" key={item.key} role="presentation">
                            <button
                                aria-controls={`demo-pane-${item.key}`}
                                aria-selected={activeTab === item.key}
                                className={`nav-link ${activeTab === item.key ? "active" : ""}`}
                                data-bs-target={`#demo-pane-${item.key}`}
                                data-tab-key={item.key}
                                id={`demo-tab-${item.key}`}
                                onClick={(event) =>
                                    Tab.getOrCreateInstance(event.currentTarget).show()
                                }
                                role="tab"
                                type="button"
                            >
                                {item.label}
                            </button>
                        </li>
                    ))}
                </ul>
                <div
                    className={`tab-content border rounded p-3 ${tabsPresentation === "tabs" ? "rounded-top-0" : ""}`}
                >
                    {tabItems.map((item) => (
                        <div
                            aria-labelledby={`demo-tab-${item.key}`}
                            className={`tab-pane fade ${activeTab === item.key ? "show active" : ""}`}
                            id={`demo-pane-${item.key}`}
                            key={item.key}
                            role="tabpanel"
                            tabIndex="0"
                        >
                            {item.content}
                        </div>
                    ))}
                </div>
                <p aria-live="polite" className="small text-secondary mb-0">
                    Showing the {tabItems.find((item) => item.key === activeTab)?.label} panel with
                    Bootstrap {tabsPresentation}.
                </p>
            </div>
        );
    }
    if (slug === "offcanvas")
        return (
            <div className="vstack gap-3">
                <div className="d-flex flex-wrap align-items-center gap-2">
                    <span className="fw-semibold me-1">Panel placement</span>
                    {[
                        { value: "start", label: "Left" },
                        { value: "end", label: "Right" },
                        { value: "top", label: "Top" },
                        { value: "bottom", label: "Bottom" },
                    ].map((placement) => (
                        <button
                            aria-pressed={offcanvasPlacement === placement.value}
                            className={`btn btn-sm ${offcanvasPlacement === placement.value ? "btn-primary" : "btn-outline-primary"}`}
                            key={placement.value}
                            onClick={() => setOffcanvasPlacement(placement.value)}
                            type="button"
                        >
                            {placement.label}
                        </button>
                    ))}
                    <button
                        aria-controls={offcanvasId}
                        aria-expanded={offcanvasOpen}
                        className="btn btn-primary ms-sm-auto"
                        onClick={() =>
                            Offcanvas.getOrCreateInstance(offcanvasElementRef.current).show()
                        }
                        type="button"
                    >
                        Open {offcanvasPlacement} panel
                    </button>
                </div>
                <div aria-live="polite" className="card">
                    <div className="card-body">
                        <p className="small text-secondary text-uppercase mb-1">
                            Current selection
                        </p>
                        <h3 className="h5 mb-0">{offcanvasSection}</h3>
                    </div>
                </div>
                <div
                    aria-hidden={!offcanvasOpen}
                    aria-labelledby={`${offcanvasId}-title`}
                    className={`offcanvas offcanvas-${offcanvasPlacement}`}
                    id={offcanvasId}
                    ref={offcanvasElementRef}
                    tabIndex="-1"
                >
                    <div className="offcanvas-header border-bottom">
                        <div>
                            <p className="small text-secondary text-uppercase mb-1">Field Notes</p>
                            <h3 className="offcanvas-title h5 mb-0" id={`${offcanvasId}-title`}>
                                Explore the workspace
                            </h3>
                        </div>
                        <button
                            aria-label="Close panel"
                            className="btn-close"
                            onClick={() =>
                                Offcanvas.getOrCreateInstance(offcanvasElementRef.current).hide()
                            }
                            type="button"
                        />
                    </div>
                    <div className="offcanvas-body">
                        <p className="text-secondary">
                            An offcanvas panel can hold secondary navigation and tools while keeping
                            the current page in view.
                        </p>
                        <div aria-label="Workspace sections" className="list-group">
                            {["Overview", "Projects", "Preferences"].map((section) => (
                                <button
                                    aria-current={offcanvasSection === section ? "page" : undefined}
                                    className={`list-group-item list-group-item-action ${offcanvasSection === section ? "active" : ""}`}
                                    key={section}
                                    onClick={() => {
                                        setOffcanvasSection(section);
                                        Offcanvas.getOrCreateInstance(
                                            offcanvasElementRef.current,
                                        ).hide();
                                    }}
                                    type="button"
                                >
                                    {section}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        );
    if (slug === "pagination") {
        const results = [
            { title: "Getting started with the grid", type: "Layout guide" },
            { title: "Choosing a responsive breakpoint", type: "Reference" },
            { title: "Spacing utilities in practice", type: "Utility guide" },
            { title: "Building accessible forms", type: "Component guide" },
            { title: "Working with navigation tabs", type: "Component guide" },
            { title: "Color modes and themes", type: "Customization" },
            { title: "Designing a responsive navbar", type: "Component guide" },
            { title: "Making tables scroll on small screens", type: "Content guide" },
            { title: "Using flex utilities", type: "Utility guide" },
            { title: "Creating a modal dialog", type: "Component guide" },
            { title: "Aligning content with containers", type: "Layout guide" },
            { title: "Adding feedback with alerts", type: "Component guide" },
            { title: "Optimizing production styles", type: "Build guide" },
            { title: "Applying border utilities", type: "Utility guide" },
            { title: "Improving keyboard navigation", type: "Accessibility" },
        ];
        const pageSize = 3;
        const pageCount = Math.ceil(results.length / pageSize);
        const visibleResults = results.slice(
            (paginationPage - 1) * pageSize,
            paginationPage * pageSize,
        );
        return (
            <div className="vstack gap-3">
                <div
                    aria-live="polite"
                    className="d-flex flex-wrap align-items-center justify-content-between gap-2"
                >
                    <h3 className="h6 mb-0">Bootstrap learning resources</h3>
                    <span className="small text-secondary">
                        Showing {(paginationPage - 1) * pageSize + 1}–
                        {Math.min(paginationPage * pageSize, results.length)} of {results.length}{" "}
                        results
                    </span>
                </div>
                <ul className="list-group">
                    {visibleResults.map((result) => (
                        <li
                            className="list-group-item d-flex flex-wrap align-items-center justify-content-between gap-2"
                            key={result.title}
                        >
                            <span className="fw-medium">{result.title}</span>
                            <span className="badge text-bg-light border">{result.type}</span>
                        </li>
                    ))}
                </ul>
                <nav aria-label="Resource pages">
                    <ul className="pagination flex-wrap mb-0">
                        <li className={`page-item ${paginationPage === 1 ? "disabled" : ""}`}>
                            <button
                                aria-label="Go to previous page"
                                className="page-link"
                                disabled={paginationPage === 1}
                                onClick={() => setPaginationPage((page) => page - 1)}
                                type="button"
                            >
                                Previous
                            </button>
                        </li>
                        {Array.from({ length: pageCount }, (_, index) => index + 1).map((page) => (
                            <li
                                aria-current={paginationPage === page ? "page" : undefined}
                                className={`page-item ${paginationPage === page ? "active" : ""}`}
                                key={page}
                            >
                                <button
                                    aria-label={`Go to page ${page}`}
                                    aria-pressed={paginationPage === page}
                                    className="page-link"
                                    onClick={() => setPaginationPage(page)}
                                    type="button"
                                >
                                    {page}
                                </button>
                            </li>
                        ))}
                        <li
                            className={`page-item ${paginationPage === pageCount ? "disabled" : ""}`}
                        >
                            <button
                                aria-label="Go to next page"
                                className="page-link"
                                disabled={paginationPage === pageCount}
                                onClick={() => setPaginationPage((page) => page + 1)}
                                type="button"
                            >
                                Next
                            </button>
                        </li>
                    </ul>
                </nav>
            </div>
        );
    }
    if (slug === "placeholders")
        return (
            <div className="vstack gap-3">
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
                    <div>
                        <p className="fw-semibold mb-1">Preview a loading card</p>
                        <p className="small text-secondary mb-0">
                            Switch the skeleton animation, then compare it with loaded content.
                        </p>
                    </div>
                    <div className="d-flex flex-wrap gap-2">
                        <div
                            aria-label="Placeholder animation"
                            className="btn-group btn-group-sm"
                            role="group"
                        >
                            {["glow", "wave"].map((animation) => (
                                <button
                                    aria-pressed={placeholderAnimation === animation}
                                    className={`btn ${placeholderAnimation === animation ? "btn-primary" : "btn-outline-primary"}`}
                                    key={animation}
                                    onClick={() => setPlaceholderAnimation(animation)}
                                    type="button"
                                >
                                    {animation === "glow" ? "Glow" : "Wave"}
                                </button>
                            ))}
                        </div>
                        <button
                            aria-pressed={!placeholderLoading}
                            className="btn btn-sm btn-outline-secondary"
                            onClick={() => setPlaceholderLoading((loading) => !loading)}
                            type="button"
                        >
                            {placeholderLoading ? "Show loaded card" : "Show placeholder"}
                        </button>
                    </div>
                </div>
                <div
                    aria-busy={placeholderLoading}
                    aria-live="polite"
                    className="card"
                    role="status"
                >
                    {placeholderLoading ? (
                        <div
                            className={`card-body placeholder-${placeholderAnimation}`}
                            aria-label={`${placeholderAnimation} loading placeholder`}
                        >
                            <div className="d-flex align-items-center gap-3 mb-3">
                                <span className="placeholder rounded-circle flex-shrink-0 p-4" />
                                <div className="flex-grow-1">
                                    <span className="placeholder col-5 mb-2" />
                                    <span className="placeholder col-3" />
                                </div>
                            </div>
                            <span className="placeholder col-11 mb-2" />
                            <span className="placeholder col-8 mb-4" />
                            <span className="placeholder btn btn-primary disabled col-3" />
                            <span className="visually-hidden">Loading card content</span>
                        </div>
                    ) : (
                        <div className="card-body">
                            <div className="d-flex align-items-center gap-3 mb-3">
                                <div
                                    className="rounded-circle bg-primary-subtle text-primary d-flex align-items-center justify-content-center flex-shrink-0 p-3 fw-semibold"
                                    aria-hidden="true"
                                >
                                    BL
                                </div>
                                <div>
                                    <h3 className="h5 mb-1">Bootstrap layout guide</h3>
                                    <p className="small text-secondary mb-0">Updated just now</p>
                                </div>
                            </div>
                            <p className="card-text">
                                Learn how containers, rows, and columns work together to build
                                responsive pages.
                            </p>
                            <button
                                className="btn btn-primary btn-sm"
                                onClick={() => setPlaceholderLoading(true)}
                                type="button"
                            >
                                Read the guide
                            </button>
                        </div>
                    )}
                </div>
                <p className="small text-secondary mb-0">
                    {placeholderLoading
                        ? `Showing Bootstrap's ${placeholderAnimation} placeholder utilities.`
                        : "The placeholder has been replaced with the loaded card content."}
                </p>
            </div>
        );
    if (slug === "popovers")
        return (
            <div className="vstack gap-3" ref={demoRef}>
                <div className="d-flex flex-wrap align-items-center gap-2">
                    <span className="fw-semibold me-1">Popover placement</span>
                    {["top", "right", "bottom", "left"].map((placement) => (
                        <button
                            aria-pressed={popoverPlacement === placement}
                            className={`btn btn-sm ${popoverPlacement === placement ? "btn-primary" : "btn-outline-primary"}`}
                            key={placement}
                            onClick={() => {
                                setPopoverOpen(false);
                                setPopoverPlacement(placement);
                            }}
                            type="button"
                        >
                            {placement[0].toUpperCase() + placement.slice(1)}
                        </button>
                    ))}
                </div>
                <div className="border rounded p-5 text-center">
                    <button
                        aria-expanded={popoverOpen}
                        className="btn btn-primary"
                        onClick={() =>
                            Popover.getOrCreateInstance(popoverTriggerRef.current, {
                                placement: popoverPlacement,
                                trigger: "manual",
                            }).toggle()
                        }
                        ref={popoverTriggerRef}
                        type="button"
                        title="Popover title"
                        data-bs-content="A short explanation can provide context without leaving the current view."
                    >
                        {popoverOpen ? "Hide popover" : "Show popover"}
                    </button>
                </div>
                <p aria-live="polite" className="small text-secondary mb-0">
                    {popoverOpen
                        ? `Popover is open on the ${popoverPlacement}.`
                        : `Popover is closed. It will open on the ${popoverPlacement}.`}
                </p>
            </div>
        );
    if (slug === "progress")
        return (
            <div className="vstack gap-4">
                <section aria-labelledby="progress-demo-title" className="vstack gap-3">
                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
                        <h3 className="h6 mb-0" id="progress-demo-title">
                            Profile setup
                        </h3>
                        <span aria-live="polite" className="fw-semibold">
                            {progressValue}% complete
                        </span>
                    </div>
                    <div
                        aria-label="Profile setup progress"
                        aria-valuemax="100"
                        aria-valuemin="0"
                        aria-valuenow={progressValue}
                        className="progress"
                        role="progressbar"
                    >
                        <div
                            className={`progress-bar bg-${progressVariant} ${progressAnimated ? "progress-bar-striped progress-bar-animated" : ""}`}
                            style={{ width: `${progressValue}%` }}
                        >
                            {progressValue}%
                        </div>
                    </div>
                    <div className="d-flex flex-wrap align-items-center gap-2">
                        <label className="form-label mb-0 me-1" htmlFor="progress-value">
                            Progress
                        </label>
                        <input
                            aria-label="Set progress percentage"
                            className="form-range flex-grow-1 mb-0"
                            id="progress-value"
                            max="100"
                            min="0"
                            onChange={(event) => setProgressValue(Number(event.target.value))}
                            step="5"
                            type="range"
                            value={progressValue}
                        />
                        <button
                            className="btn btn-sm btn-outline-secondary"
                            onClick={() => setProgressValue(0)}
                            type="button"
                        >
                            Reset
                        </button>
                    </div>
                </section>
                <div className="d-flex flex-wrap align-items-center gap-2">
                    <span className="fw-semibold me-1">Color</span>
                    {["primary", "success", "warning", "danger"].map((variant) => (
                        <button
                            aria-pressed={progressVariant === variant}
                            className={`btn btn-sm ${progressVariant === variant ? `btn-${variant}` : `btn-outline-${variant}`} ${variant === "warning" ? "text-dark" : ""}`}
                            key={variant}
                            onClick={() => setProgressVariant(variant)}
                            type="button"
                        >
                            {variant[0].toUpperCase() + variant.slice(1)}
                        </button>
                    ))}
                    <button
                        aria-pressed={progressAnimated}
                        className={`btn btn-sm ${progressAnimated ? "btn-dark" : "btn-outline-dark"}`}
                        onClick={() => setProgressAnimated((animated) => !animated)}
                        type="button"
                    >
                        {progressAnimated ? "Turn animation off" : "Turn animation on"}
                    </button>
                </div>
                <p className="small text-secondary mb-0">
                    Adjust the value and appearance to preview Bootstrap progress bar variants.
                </p>
            </div>
        );
    if (slug === "scrollspy") {
        const sections = [
            {
                id: "demo-scroll-one",
                label: "Containers",
                copy: "Containers provide responsive width constraints so content stays readable across screen sizes. Bootstrap includes fixed-width and fluid options for common layouts.",
            },
            {
                id: "demo-scroll-two",
                label: "Grid system",
                copy: "Rows and columns create a flexible layout. Combine breakpoint-aware column classes to change the arrangement as the viewport grows.",
            },
            {
                id: "demo-scroll-three",
                label: "Utilities",
                copy: "Spacing, display, and alignment utilities help refine a layout directly in markup. Scrollspy tracks which section is currently in view.",
            },
        ];
        return (
            <div className="vstack gap-3" ref={demoRef}>
                <div className="row g-3">
                    <nav
                        aria-label="Guide sections"
                        className="col-12 col-sm-4"
                        id="demo-scrollspy-nav"
                    >
                        <div className="nav nav-pills flex-column">
                            {sections.map((section) => (
                                <a
                                    aria-current={
                                        activeScrollSection === section.id ? "location" : undefined
                                    }
                                    className={`nav-link ${activeScrollSection === section.id ? "active" : ""}`}
                                    href={`#${section.id}`}
                                    key={section.id}
                                    onClick={(event) => {
                                        event.preventDefault();
                                        const container = scrollspyContainerRef.current;
                                        const target = container?.querySelector(`#${section.id}`);
                                        if (container && target) {
                                            const containerTop =
                                                container.getBoundingClientRect().top;
                                            const targetTop = target.getBoundingClientRect().top;
                                            container.scrollTo({
                                                top:
                                                    container.scrollTop +
                                                    targetTop -
                                                    containerTop -
                                                    container.clientTop,
                                                behavior: "smooth",
                                            });
                                        }
                                        setActiveScrollSection(section.id);
                                    }}
                                >
                                    {section.label}
                                </a>
                            ))}
                        </div>
                    </nav>
                    <div className="col-12 col-sm-8">
                        <div
                            className="overflow-auto border rounded p-3"
                            data-bs-smooth-scroll="true"
                            data-bs-spy="scroll"
                            ref={scrollspyContainerRef}
                            style={{ height: "240px" }}
                            tabIndex="0"
                        >
                            {sections.map((section) => (
                                <section
                                    aria-labelledby={`${section.id}-title`}
                                    className="mb-4"
                                    key={section.id}
                                >
                                    <h3 className="h5" id={section.id}>
                                        <span id={`${section.id}-title`}>{section.label}</span>
                                    </h3>
                                    <p>{section.copy}</p>
                                    <p className="mb-0">
                                        Scroll this panel or choose a section name to see the active
                                        navigation state update.
                                    </p>
                                </section>
                            ))}
                        </div>
                    </div>
                </div>
                <p aria-live="polite" className="small text-secondary mb-0">
                    Active section:{" "}
                    {sections.find((section) => section.id === activeScrollSection)?.label ??
                        sections[0].label}
                    . Scroll the content panel to update it.
                </p>
            </div>
        );
    }
    if (slug === "spinners")
        return (
            <div className="vstack gap-3">
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
                    <div>
                        <p className="fw-semibold mb-1">Simulate loading content</p>
                        <p className="small text-secondary mb-0">
                            Choose a Bootstrap spinner style, then start a short request.
                        </p>
                    </div>
                    <div aria-label="Spinner style" className="btn-group" role="group">
                        {["border", "grow"].map((style) => (
                            <button
                                aria-pressed={spinnerStyle === style}
                                className={`btn ${spinnerStyle === style ? "btn-primary" : "btn-outline-primary"}`}
                                key={style}
                                onClick={() => setSpinnerStyle(style)}
                                type="button"
                            >
                                {style === "border" ? "Border" : "Grow"}
                            </button>
                        ))}
                    </div>
                </div>
                <div
                    aria-busy={spinnerLoading}
                    aria-live="polite"
                    className={`alert ${spinnerLoading ? "alert-primary" : "alert-light border"} d-flex align-items-center gap-3 mb-0`}
                    role="status"
                >
                    {spinnerLoading ? (
                        <span
                            aria-hidden="true"
                            className={`${spinnerStyle === "border" ? "spinner-border" : "spinner-grow"} text-primary flex-shrink-0`}
                        />
                    ) : (
                        <span className="badge text-bg-success">Ready</span>
                    )}
                    <span>{spinnerLoading ? "Loading your content…" : spinnerNotice}</span>
                </div>
                <div className="d-flex flex-wrap gap-2">
                    <button
                        className="btn btn-primary"
                        disabled={spinnerLoading}
                        onClick={() => {
                            setSpinnerNotice("Loading request started.");
                            setSpinnerLoading(true);
                        }}
                        type="button"
                    >
                        {spinnerLoading && (
                            <span
                                aria-hidden="true"
                                className="spinner-border spinner-border-sm me-2"
                            />
                        )}
                        {spinnerLoading ? "Loading…" : "Start request"}
                    </button>
                    {spinnerLoading && (
                        <button
                            className="btn btn-outline-secondary"
                            onClick={() => {
                                setSpinnerLoading(false);
                                setSpinnerNotice("Request cancelled.");
                            }}
                            type="button"
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </div>
        );
    if (slug === "toasts")
        return (
            <div className="vstack gap-3" ref={demoRef}>
                <div>
                    <p className="fw-semibold mb-2">Trigger a notification</p>
                    <div
                        className="d-flex flex-wrap gap-2"
                        role="group"
                        aria-label="Toast examples"
                    >
                        {toastExamples.map((example) => (
                            <button
                                aria-pressed={activeToast.id === example.id}
                                className={`btn btn-outline-${example.variant} ${example.variant === "warning" ? "text-dark" : ""}`}
                                key={example.id}
                                onClick={() => showToastExample(example)}
                                type="button"
                            >
                                {example.label}
                            </button>
                        ))}
                    </div>
                </div>
                <div aria-label="Toast preview area" className="toast-container position-static">
                    <div
                        aria-atomic="true"
                        aria-live="polite"
                        className="toast"
                        ref={toastRef}
                        role="status"
                    >
                        <div className="toast-header">
                            <span
                                aria-hidden="true"
                                className={`rounded-circle text-bg-${activeToast.variant} me-2 p-2`}
                            />
                            <strong className="me-auto">{activeToast.title}</strong>
                            <small>Just now</small>
                            <button
                                aria-label="Close notification"
                                className="btn-close"
                                onClick={() =>
                                    toastRef.current &&
                                    Toast.getOrCreateInstance(toastRef.current, {
                                        autohide: true,
                                        delay: 4000,
                                    }).hide()
                                }
                                type="button"
                            />
                        </div>
                        <div className="toast-body">{activeToast.message}</div>
                    </div>
                </div>
                <p aria-live="polite" className="small text-secondary mb-0">
                    The toast closes automatically after four seconds, or use the close button to
                    dismiss it now.
                </p>
            </div>
        );
    if (slug === "tooltips")
        return (
            <div className="vstack gap-3" ref={demoRef}>
                <div className="d-flex flex-wrap align-items-center gap-2">
                    <span className="fw-semibold me-1">Placement</span>
                    {["top", "right", "bottom", "left"].map((placement) => (
                        <button
                            aria-pressed={tooltipPlacement === placement}
                            className={`btn btn-sm ${tooltipPlacement === placement ? "btn-primary" : "btn-outline-primary"}`}
                            key={placement}
                            onClick={() => {
                                setTooltipOpen(false);
                                setTooltipPlacement(placement);
                            }}
                            type="button"
                        >
                            {placement[0].toUpperCase() + placement.slice(1)}
                        </button>
                    ))}
                </div>
                <div className="d-flex flex-wrap align-items-center gap-2">
                    <span className="fw-semibold me-1">Show on</span>
                    {["hover", "focus", "click"].map((activation) => (
                        <button
                            aria-pressed={tooltipActivation === activation}
                            className={`btn btn-sm ${tooltipActivation === activation ? "btn-dark" : "btn-outline-dark"}`}
                            key={activation}
                            onClick={() => {
                                setTooltipOpen(false);
                                setTooltipActivation(activation);
                            }}
                            type="button"
                        >
                            {activation[0].toUpperCase() + activation.slice(1)}
                        </button>
                    ))}
                </div>
                <div className="border rounded p-5 text-center">
                    <button
                        aria-expanded={tooltipOpen}
                        className="btn btn-outline-primary"
                        ref={tooltipTriggerRef}
                        title="A short hint appears beside this control."
                        type="button"
                    >
                        {tooltipActivation === "hover"
                            ? "Hover or focus here"
                            : tooltipActivation === "focus"
                              ? "Focus here to see the hint"
                              : "Click to toggle the hint"}
                    </button>
                </div>
                <p aria-live="polite" className="small text-secondary mb-0">
                    {tooltipOpen
                        ? `Tooltip shown on the ${tooltipPlacement}.`
                        : `Tooltip set to appear on ${tooltipActivation}, placed on the ${tooltipPlacement}.`}
                </p>
            </div>
        );

    return (
        <p className="text-secondary mb-0">
            Select a component topic to view its Bootstrap example.
        </p>
    );
};

const UtilityDemo = ({ slug }) => {
    const [apiProperty, setApiProperty] = useState("width");
    const [apiValue, setApiValue] = useState("50");
    const [apiColor, setApiColor] = useState("primary");
    const [backgroundColor, setBackgroundColor] = useState("primary");
    const [backgroundOpacity, setBackgroundOpacity] = useState("100");
    const [backgroundGradient, setBackgroundGradient] = useState(false);
    const [borderSide, setBorderSide] = useState("all");
    const [borderWidth, setBorderWidth] = useState("3");
    const [borderColor, setBorderColor] = useState("primary");
    const [borderRadius, setBorderRadius] = useState("3");
    const [utilityTextColor, setUtilityTextColor] = useState("primary");
    const [utilityBackgroundColor, setUtilityBackgroundColor] = useState("primary-subtle");
    const [displayBreakpoint, setDisplayBreakpoint] = useState("md");
    const [displayMode, setDisplayMode] = useState("block");
    const [flexDirection, setFlexDirection] = useState("row");
    const [flexJustify, setFlexJustify] = useState("between");
    const [flexAlign, setFlexAlign] = useState("center");
    const [flexGap, setFlexGap] = useState("3");
    const [flexWrap, setFlexWrap] = useState(true);
    const [floatSide, setFloatSide] = useState("end");
    const [floatBreakpoint, setFloatBreakpoint] = useState("always");
    const [clearfixEnabled, setClearfixEnabled] = useState(true);
    const [userSelection, setUserSelection] = useState("all");
    const [pointerEventsEnabled, setPointerEventsEnabled] = useState(true);
    const [interactionFeedback, setInteractionFeedback] = useState(
        "The action has not been activated yet.",
    );
    const [utilityLinkColor, setUtilityLinkColor] = useState("primary");
    const [utilityLinkUnderline, setUtilityLinkUnderline] = useState("25");
    const [utilityLinkOffset, setUtilityLinkOffset] = useState("2");
    const [utilityLinkOpacity, setUtilityLinkOpacity] = useState("100");
    const [utilityLinkHoverUnderline, setUtilityLinkHoverUnderline] = useState(true);
    const [utilityLinkHoverOpacity, setUtilityLinkHoverOpacity] = useState(false);
    const [utilityLinkFeedback, setUtilityLinkFeedback] = useState(
        "Activate the link to test its action.",
    );
    const [objectFitMode, setObjectFitMode] = useState("cover");
    const [objectFitRatio, setObjectFitRatio] = useState("4x3");
    const [opacityUtilityValue, setOpacityUtilityValue] = useState("100");
    const [overflowMode, setOverflowMode] = useState("auto");
    const [overflowAxis, setOverflowAxis] = useState("y");
    const [overflowLongContent, setOverflowLongContent] = useState(true);
    const [positionAnchor, setPositionAnchor] = useState("top-end");
    const [positionTranslate, setPositionTranslate] = useState("middle");
    const [positionLabel, setPositionLabel] = useState("Notification");
    const [shadowLevel, setShadowLevel] = useState("default");
    const [shadowSurface, setShadowSurface] = useState("body-tertiary");
    const [sizingWidth, setSizingWidth] = useState("50");
    const [sizingHeight, setSizingHeight] = useState("50");
    const [spacingPadding, setSpacingPadding] = useState("3");
    const [spacingMargin, setSpacingMargin] = useState("2");
    const [spacingGap, setSpacingGap] = useState("3");
    const [utilityText, setUtilityText] = useState(
        "Bootstrap text utilities make it easy to tune hierarchy, alignment, and readability.",
    );
    const [textAlignment, setTextAlignment] = useState("start");
    const [textSize, setTextSize] = useState("4");
    const [textWeight, setTextWeight] = useState("normal");
    const [textTransform, setTextTransform] = useState("none");
    const [textColor, setTextColor] = useState("body");
    const [textLineHeight, setTextLineHeight] = useState("base");
    const [textOverflowMode, setTextOverflowMode] = useState("wrap");
    const [verticalAlignment, setVerticalAlignment] = useState("middle");
    const [verticalMarkerSize, setVerticalMarkerSize] = useState("4");
    const [visibilityMode, setVisibilityMode] = useState("visible");
    const [zIndexFirst, setZIndexFirst] = useState("1");
    const [zIndexSecond, setZIndexSecond] = useState("3");

    if (slug === "api") {
        const utilityClass = apiProperty === "width" ? "w" : "opacity";
        const previewClass = `${utilityClass}-${apiValue}`;
        const propertyValues =
            apiProperty === "width"
                ? ["25", "50", "75", "100"].map((value) => `${value}: ${value}%,`).join("\n      ")
                : ["25", "50", "75", "100"].map((value) => `${value}: .${value},`).join("\n      ");
        const textColor = ["warning", "light"].includes(apiColor) ? "text-dark" : "text-white";

        return (
            <div className="vstack gap-4">
                <div className="alert alert-info mb-0" role="note">
                    The Utility API is a Sass build-time system. Change the configuration below to
                    explore how a Sass map can generate a utility family, then see the matching
                    Bootstrap class in the preview.
                </div>

                <div className="row g-4">
                    <div className="col-lg-5">
                        <h3 className="h6 fw-bold">Configure a utility</h3>
                        <div className="vstack gap-3">
                            <div>
                                <label className="form-label" htmlFor="utility-api-property">
                                    Property
                                </label>
                                <select
                                    className="form-select"
                                    id="utility-api-property"
                                    onChange={(event) => {
                                        setApiProperty(event.target.value);
                                        setApiValue("50");
                                    }}
                                    value={apiProperty}
                                >
                                    <option value="width">Width</option>
                                    <option value="opacity">Opacity</option>
                                </select>
                            </div>
                            <div>
                                <label className="form-label" htmlFor="utility-api-value">
                                    Value: {apiValue}
                                </label>
                                <select
                                    className="form-select"
                                    id="utility-api-value"
                                    onChange={(event) => setApiValue(event.target.value)}
                                    value={apiValue}
                                >
                                    {["25", "50", "75", "100"].map((value) => (
                                        <option key={value} value={value}>
                                            {value}
                                            {apiProperty === "width" ? "%" : " opacity"}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="form-label" htmlFor="utility-api-color">
                                    Preview color
                                </label>
                                <select
                                    className="form-select"
                                    id="utility-api-color"
                                    onChange={(event) => setApiColor(event.target.value)}
                                    value={apiColor}
                                >
                                    {["primary", "success", "warning", "danger", "dark"].map(
                                        (color) => (
                                            <option key={color} value={color}>
                                                {color[0].toUpperCase() + color.slice(1)}
                                            </option>
                                        ),
                                    )}
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-7">
                        <h3 className="h6 fw-bold">Generated Sass map</h3>
                        <pre className="bg-dark text-light rounded p-3 mb-0 overflow-auto">
                            <code>{`$utilities: (\n  "${apiProperty}": (\n    property: ${apiProperty},\n    class: ${utilityClass},\n    values: (\n      ${propertyValues}\n    )\n  )\n);`}</code>
                        </pre>
                    </div>
                </div>

                <div className="border rounded-3 p-3 p-md-4">
                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                        <h3 className="h6 fw-bold mb-0">Live preview</h3>
                        <code className="badge text-bg-secondary">.{previewClass}</code>
                    </div>
                    <div aria-live="polite" className="bg-body-tertiary rounded p-3">
                        <div className={`rounded p-3 ${previewClass} bg-${apiColor} ${textColor}`}>
                            Utility API output: <strong>.{previewClass}</strong>
                        </div>
                    </div>
                    <p className="small text-secondary mt-3 mb-0">
                        The Sass map defines the available classes at build time. The controls
                        preview an existing Bootstrap utility class; they do not compile Sass in the
                        browser.
                    </p>
                </div>
            </div>
        );
    }
    if (slug === "background") {
        const backgroundClass = `bg-${backgroundColor} bg-opacity-${backgroundOpacity}${backgroundGradient ? " bg-gradient" : ""}`;
        const textClass = ["warning", "info", "light"].includes(backgroundColor)
            ? "text-dark"
            : "text-white";

        return (
            <div className="vstack gap-4">
                <div className="row g-4">
                    <div className="col-lg-5">
                        <h3 className="h6 fw-bold">Customize the background</h3>
                        <div className="vstack gap-3">
                            <div>
                                <label className="form-label" htmlFor="utility-background-color">
                                    Background color
                                </label>
                                <select
                                    className="form-select"
                                    id="utility-background-color"
                                    onChange={(event) => setBackgroundColor(event.target.value)}
                                    value={backgroundColor}
                                >
                                    {[
                                        "primary",
                                        "secondary",
                                        "success",
                                        "danger",
                                        "warning",
                                        "info",
                                        "light",
                                        "dark",
                                    ].map((color) => (
                                        <option key={color} value={color}>
                                            {color[0].toUpperCase() + color.slice(1)}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <fieldset>
                                <legend className="form-label">Background opacity</legend>
                                <div
                                    aria-label="Background opacity"
                                    className="btn-group flex-wrap"
                                    role="group"
                                >
                                    {["10", "25", "50", "75", "100"].map((opacity) => (
                                        <button
                                            aria-pressed={backgroundOpacity === opacity}
                                            className={`btn ${backgroundOpacity === opacity ? "btn-primary" : "btn-outline-primary"}`}
                                            key={opacity}
                                            onClick={() => setBackgroundOpacity(opacity)}
                                            type="button"
                                        >
                                            {opacity}%
                                        </button>
                                    ))}
                                </div>
                            </fieldset>
                            <button
                                aria-pressed={backgroundGradient}
                                className={`btn align-self-start ${backgroundGradient ? "btn-dark" : "btn-outline-dark"}`}
                                onClick={() => setBackgroundGradient((enabled) => !enabled)}
                                type="button"
                            >
                                {backgroundGradient ? "Remove gradient" : "Add gradient"}
                            </button>
                        </div>
                    </div>

                    <div className="col-lg-7">
                        <h3 className="h6 fw-bold">Live preview</h3>
                        <div aria-live="polite" className="bg-body-tertiary rounded p-3 p-md-4">
                            <div className={`rounded-3 p-4 p-md-5 ${backgroundClass} ${textClass}`}>
                                <span className="badge text-bg-light mb-3">
                                    Bootstrap background utilities
                                </span>
                                <h4 className="h5 fw-bold">Build contrast with color</h4>
                                <p className="mb-0">
                                    Adjust the controls to see the background, transparency, and
                                    gradient utilities compose together.
                                </p>
                            </div>
                        </div>
                        <p className="small text-secondary mt-3 mb-0">
                            Applied classes: <code>{backgroundClass}</code>
                        </p>
                    </div>
                </div>
            </div>
        );
    }
    if (slug === "borders") {
        const sideClass = borderSide === "all" ? "border" : `border-${borderSide}`;
        const radiusClass = borderRadius === "pill" ? "rounded-pill" : `rounded-${borderRadius}`;
        const previewClasses = `${sideClass} border-${borderWidth} border-${borderColor} ${radiusClass}`;

        return (
            <div className="vstack gap-4">
                <div className="row g-4">
                    <div className="col-lg-5">
                        <h3 className="h6 fw-bold">Configure the border</h3>
                        <div className="vstack gap-3">
                            <fieldset>
                                <legend className="form-label">Side</legend>
                                <div
                                    aria-label="Border side"
                                    className="btn-group flex-wrap"
                                    role="group"
                                >
                                    {["all", "top", "end", "bottom", "start"].map((side) => (
                                        <button
                                            aria-pressed={borderSide === side}
                                            className={`btn ${borderSide === side ? "btn-primary" : "btn-outline-primary"}`}
                                            key={side}
                                            onClick={() => setBorderSide(side)}
                                            type="button"
                                        >
                                            {side[0].toUpperCase() + side.slice(1)}
                                        </button>
                                    ))}
                                </div>
                            </fieldset>
                            <fieldset>
                                <legend className="form-label">Thickness</legend>
                                <div
                                    aria-label="Border thickness"
                                    className="btn-group"
                                    role="group"
                                >
                                    {["1", "2", "3", "4", "5"].map((width) => (
                                        <button
                                            aria-pressed={borderWidth === width}
                                            className={`btn ${borderWidth === width ? "btn-primary" : "btn-outline-primary"}`}
                                            key={width}
                                            onClick={() => setBorderWidth(width)}
                                            type="button"
                                        >
                                            {width}
                                        </button>
                                    ))}
                                </div>
                            </fieldset>
                            <div>
                                <label className="form-label" htmlFor="utility-border-color">
                                    Border color
                                </label>
                                <select
                                    className="form-select"
                                    id="utility-border-color"
                                    onChange={(event) => setBorderColor(event.target.value)}
                                    value={borderColor}
                                >
                                    {[
                                        "primary",
                                        "secondary",
                                        "success",
                                        "danger",
                                        "warning",
                                        "info",
                                        "dark",
                                    ].map((color) => (
                                        <option key={color} value={color}>
                                            {color[0].toUpperCase() + color.slice(1)}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="form-label" htmlFor="utility-border-radius">
                                    Corner radius
                                </label>
                                <select
                                    className="form-select"
                                    id="utility-border-radius"
                                    onChange={(event) => setBorderRadius(event.target.value)}
                                    value={borderRadius}
                                >
                                    <option value="0">None</option>
                                    <option value="1">Small</option>
                                    <option value="3">Medium</option>
                                    <option value="pill">Pill</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-7">
                        <h3 className="h6 fw-bold">Live preview</h3>
                        <div aria-live="polite" className="bg-body-tertiary rounded p-3 p-md-4">
                            <div className={`bg-body p-4 ${previewClasses}`}>
                                <span className="badge text-bg-secondary mb-3">
                                    Border utility preview
                                </span>
                                <h4 className="h5 fw-bold">A clear edge for this content</h4>
                                <p className="mb-0">
                                    Change the side, thickness, color, or radius to see the border
                                    utilities combine.
                                </p>
                            </div>
                        </div>
                        <p className="small text-secondary mt-3 mb-0">
                            Applied classes: <code>{previewClasses}</code>
                        </p>
                    </div>
                </div>
            </div>
        );
    }
    if (slug === "colors") {
        const textClass = `text-${utilityTextColor}`;
        const backgroundClass = `bg-${utilityBackgroundColor}`;

        return (
            <div className="vstack gap-4">
                <div className="row g-4">
                    <div className="col-lg-5">
                        <h3 className="h6 fw-bold">Choose a color utility</h3>
                        <div className="vstack gap-3">
                            <div>
                                <label className="form-label" htmlFor="utility-text-color">
                                    Text color
                                </label>
                                <select
                                    className="form-select"
                                    id="utility-text-color"
                                    onChange={(event) => setUtilityTextColor(event.target.value)}
                                    value={utilityTextColor}
                                >
                                    {[
                                        "primary",
                                        "secondary",
                                        "success",
                                        "danger",
                                        "warning",
                                        "info",
                                        "body-emphasis",
                                        "body-secondary",
                                        "dark",
                                        "white",
                                    ].map((color) => (
                                        <option key={color} value={color}>
                                            {color[0].toUpperCase() +
                                                color.slice(1).replace(/-/g, " ")}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label
                                    className="form-label"
                                    htmlFor="utility-background-color-choice"
                                >
                                    Background color
                                </label>
                                <select
                                    className="form-select"
                                    id="utility-background-color-choice"
                                    onChange={(event) =>
                                        setUtilityBackgroundColor(event.target.value)
                                    }
                                    value={utilityBackgroundColor}
                                >
                                    {[
                                        "body",
                                        "body-secondary",
                                        "primary-subtle",
                                        "secondary-subtle",
                                        "success-subtle",
                                        "danger-subtle",
                                        "warning-subtle",
                                        "info-subtle",
                                        "light",
                                        "dark",
                                        "primary",
                                        "success",
                                        "warning",
                                        "danger",
                                        "info",
                                    ].map((color) => (
                                        <option key={color} value={color}>
                                            {color[0].toUpperCase() +
                                                color.slice(1).replace(/-/g, " ")}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-7">
                        <h3 className="h6 fw-bold">Live preview</h3>
                        <div
                            aria-live="polite"
                            className={`rounded-3 border p-4 p-md-5 ${backgroundClass}`}
                        >
                            <span className={`badge bg-body border mb-3 ${textClass}`}>
                                Bootstrap color utilities
                            </span>
                            <h4 className={`h5 fw-bold ${textClass}`}>Use color with purpose</h4>
                            <p className={`mb-0 ${textClass}`}>
                                Pair text and background utilities to emphasize a message, status,
                                or section.
                            </p>
                        </div>
                        <p className="small text-secondary mt-3 mb-0">
                            Applied classes: <code>{textClass}</code> <code>{backgroundClass}</code>
                        </p>
                    </div>
                </div>
                <div className="alert alert-warning mb-0" role="note">
                    Check text contrast when pairing colors, especially for small text and
                    interactive controls.
                </div>
            </div>
        );
    }
    if (slug === "display") {
        const displayClass =
            displayMode === "none"
                ? "d-none"
                : displayBreakpoint === "always"
                  ? `d-${displayMode}`
                  : `d-none d-${displayBreakpoint}-${displayMode}`;
        const breakpointLabel =
            displayBreakpoint === "always"
                ? "all viewport sizes"
                : `the ${displayBreakpoint} breakpoint and wider`;

        return (
            <div className="vstack gap-4">
                <div className="row g-4">
                    <div className="col-lg-5">
                        <h3 className="h6 fw-bold">Configure responsive display</h3>
                        <div className="vstack gap-3">
                            <div>
                                <label className="form-label" htmlFor="utility-display-mode">
                                    Display mode
                                </label>
                                <select
                                    className="form-select"
                                    id="utility-display-mode"
                                    onChange={(event) => setDisplayMode(event.target.value)}
                                    value={displayMode}
                                >
                                    {["none", "block", "inline-block", "flex", "grid"].map(
                                        (mode) => (
                                            <option key={mode} value={mode}>
                                                {mode}
                                            </option>
                                        ),
                                    )}
                                </select>
                            </div>
                            <div>
                                <label className="form-label" htmlFor="utility-display-breakpoint">
                                    Visible from
                                </label>
                                <select
                                    className="form-select"
                                    disabled={displayMode === "none"}
                                    id="utility-display-breakpoint"
                                    onChange={(event) => setDisplayBreakpoint(event.target.value)}
                                    value={displayBreakpoint}
                                >
                                    <option value="always">All viewport sizes</option>
                                    {["sm", "md", "lg", "xl", "xxl"].map((breakpoint) => (
                                        <option key={breakpoint} value={breakpoint}>
                                            {breakpoint.toUpperCase()} and wider
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-7">
                        <h3 className="h6 fw-bold">Live preview</h3>
                        <div className="bg-body-tertiary rounded-3 p-3 p-md-4">
                            <div
                                aria-live="polite"
                                className={`bg-body border rounded-3 p-3 ${displayClass}`}
                            >
                                <span className="badge text-bg-primary mb-2">
                                    Responsive notice
                                </span>
                                <h4 className="h6 fw-bold">
                                    Display utilities respond to breakpoints
                                </h4>
                                <p className="mb-3">
                                    This notice uses the selected display class to control its
                                    layout and visibility.
                                </p>
                                <div className="d-flex flex-wrap gap-2">
                                    <span className="badge text-bg-success">Content</span>
                                    <span className="badge text-bg-warning">Actions</span>
                                    <span className="badge text-bg-secondary">Details</span>
                                </div>
                            </div>
                        </div>
                        <p className="small text-secondary mt-3 mb-0">
                            Applied class: <code>{displayClass}</code>.{" "}
                            {displayMode === "none"
                                ? "The preview is hidden at every width."
                                : `It uses ${displayMode} at ${breakpointLabel}. Resize the browser to cross the breakpoint.`}
                        </p>
                    </div>
                </div>
            </div>
        );
    }
    if (slug === "flex") {
        const flexClasses = `d-flex flex-${flexDirection} justify-content-${flexJustify} align-items-${flexAlign} gap-${flexGap} ${flexWrap ? "flex-wrap" : "flex-nowrap"}`;

        return (
            <div className="vstack gap-4">
                <div className="row g-4">
                    <div className="col-lg-5">
                        <h3 className="h6 fw-bold">Arrange the items</h3>
                        <div className="vstack gap-3">
                            <div>
                                <label className="form-label" htmlFor="utility-flex-direction">
                                    Direction
                                </label>
                                <select
                                    className="form-select"
                                    id="utility-flex-direction"
                                    onChange={(event) => setFlexDirection(event.target.value)}
                                    value={flexDirection}
                                >
                                    <option value="row">Row</option>
                                    <option value="column">Column</option>
                                </select>
                            </div>
                            <div>
                                <label className="form-label" htmlFor="utility-flex-justify">
                                    Justify content
                                </label>
                                <select
                                    className="form-select"
                                    id="utility-flex-justify"
                                    onChange={(event) => setFlexJustify(event.target.value)}
                                    value={flexJustify}
                                >
                                    {["start", "center", "end", "between", "around", "evenly"].map(
                                        (value) => (
                                            <option key={value} value={value}>
                                                {value.replace(/-/g, " ")}
                                            </option>
                                        ),
                                    )}
                                </select>
                            </div>
                            <div>
                                <label className="form-label" htmlFor="utility-flex-align">
                                    Align items
                                </label>
                                <select
                                    className="form-select"
                                    id="utility-flex-align"
                                    onChange={(event) => setFlexAlign(event.target.value)}
                                    value={flexAlign}
                                >
                                    {["start", "center", "end", "baseline", "stretch"].map(
                                        (value) => (
                                            <option key={value} value={value}>
                                                {value}
                                            </option>
                                        ),
                                    )}
                                </select>
                            </div>
                            <fieldset>
                                <legend className="form-label">Gap</legend>
                                <div aria-label="Flex gap" className="btn-group" role="group">
                                    {["0", "1", "2", "3", "4", "5"].map((value) => (
                                        <button
                                            aria-pressed={flexGap === value}
                                            className={`btn ${flexGap === value ? "btn-primary" : "btn-outline-primary"}`}
                                            key={value}
                                            onClick={() => setFlexGap(value)}
                                            type="button"
                                        >
                                            {value}
                                        </button>
                                    ))}
                                </div>
                            </fieldset>
                            <button
                                aria-pressed={flexWrap}
                                className={`btn align-self-start ${flexWrap ? "btn-dark" : "btn-outline-dark"}`}
                                onClick={() => setFlexWrap((enabled) => !enabled)}
                                type="button"
                            >
                                {flexWrap ? "Disable wrapping" : "Enable wrapping"}
                            </button>
                        </div>
                    </div>

                    <div className="col-lg-7">
                        <h3 className="h6 fw-bold">Live preview</h3>
                        <div
                            aria-live="polite"
                            className={`bg-body-tertiary rounded-3 p-3 ${flexClasses}`}
                        >
                            <div className="bg-body border rounded-3 p-3">
                                <span className="badge text-bg-primary mb-2">Item 1</span>
                                <p className="mb-0">A longer item shows alignment.</p>
                            </div>
                            <div className="bg-body border rounded-3 p-3">
                                <span className="badge text-bg-success mb-2">Item 2</span>
                                <p className="mb-0">Short item.</p>
                            </div>
                            <div className="bg-body border rounded-3 p-3">
                                <span className="badge text-bg-dark mb-2">Item 3</span>
                                <p className="mb-0">A third item to arrange.</p>
                            </div>
                        </div>
                        <p className="small text-secondary mt-3 mb-0">
                            Applied classes: <code>{flexClasses}</code>
                        </p>
                    </div>
                </div>
            </div>
        );
    }
    if (slug === "float") {
        const floatClass =
            floatSide === "none"
                ? "float-none"
                : floatBreakpoint === "always"
                  ? `float-${floatSide}`
                  : `float-none float-${floatBreakpoint}-${floatSide}`;
        const parentClass = clearfixEnabled ? "clearfix" : "";

        return (
            <div className="vstack gap-4">
                <div className="row g-4">
                    <div className="col-lg-5">
                        <h3 className="h6 fw-bold">Configure the float</h3>
                        <div className="vstack gap-3">
                            <div>
                                <label className="form-label" htmlFor="utility-float-side">
                                    Float side
                                </label>
                                <select
                                    className="form-select"
                                    id="utility-float-side"
                                    onChange={(event) => setFloatSide(event.target.value)}
                                    value={floatSide}
                                >
                                    <option value="start">Start</option>
                                    <option value="end">End</option>
                                    <option value="none">None</option>
                                </select>
                            </div>
                            <div>
                                <label className="form-label" htmlFor="utility-float-breakpoint">
                                    Apply at
                                </label>
                                <select
                                    className="form-select"
                                    disabled={floatSide === "none"}
                                    id="utility-float-breakpoint"
                                    onChange={(event) => setFloatBreakpoint(event.target.value)}
                                    value={floatBreakpoint}
                                >
                                    <option value="always">All viewport sizes</option>
                                    {["sm", "md", "lg", "xl", "xxl"].map((breakpoint) => (
                                        <option key={breakpoint} value={breakpoint}>
                                            {breakpoint.toUpperCase()} and wider
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="form-check form-switch">
                                <input
                                    checked={clearfixEnabled}
                                    className="form-check-input"
                                    id="utility-float-clearfix"
                                    onChange={(event) => setClearfixEnabled(event.target.checked)}
                                    role="switch"
                                    type="checkbox"
                                />
                                <label
                                    className="form-check-label"
                                    htmlFor="utility-float-clearfix"
                                >
                                    Contain the float with clearfix
                                </label>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-7">
                        <h3 className="h6 fw-bold">Live preview</h3>
                        <div className="border rounded-3 p-3 p-md-4">
                            <div className={`bg-body-tertiary rounded p-3 ${parentClass}`}>
                                <div
                                    className={`${floatClass} bg-primary-subtle border rounded-3 p-3 mx-3 mb-2`}
                                >
                                    <span className="badge text-bg-primary">Floated card</span>
                                    <span className="d-block small mt-2">{floatClass}</span>
                                </div>
                                <p className="mb-0">
                                    Bootstrap float utilities place this card at the inline start or
                                    end, allowing surrounding text to flow beside it. Try another
                                    side or breakpoint, then toggle clearfix to see the parent
                                    contain the floated content.
                                </p>
                            </div>
                        </div>
                        <p className="small text-secondary mt-3 mb-0">
                            Applied classes: <code>{floatClass || "none"}</code>
                            {clearfixEnabled ? (
                                <>
                                    {" "}
                                    and <code>clearfix</code>
                                </>
                            ) : null}
                        </p>
                    </div>
                </div>
            </div>
        );
    }
    if (slug === "interactions") {
        const selectionClass = `user-select-${userSelection}`;
        const pointerClass = pointerEventsEnabled ? "pe-auto" : "pe-none";

        return (
            <div className="vstack gap-4">
                <div className="row g-4">
                    <div className="col-lg-5">
                        <h3 className="h6 fw-bold">Text selection</h3>
                        <label className="form-label" htmlFor="utility-user-select">
                            Selection behavior
                        </label>
                        <select
                            className="form-select"
                            id="utility-user-select"
                            onChange={(event) => setUserSelection(event.target.value)}
                            value={userSelection}
                        >
                            {["auto", "all", "none"].map((mode) => (
                                <option key={mode} value={mode}>
                                    {mode}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="col-lg-7">
                        <h3 className="h6 fw-bold">Try selecting this text</h3>
                        <div
                            aria-live="polite"
                            className={`bg-body-tertiary border rounded-3 p-4 ${selectionClass}`}
                        >
                            <p className="fw-bold mb-2">Bootstrap interaction utilities</p>
                            <p className="mb-0">
                                Select this sentence to test <code>{selectionClass}</code>. Choose
                                another mode and try selecting it again.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="border-top pt-4">
                    <h3 className="h6 fw-bold">Pointer events</h3>
                    <div className="form-check form-switch mb-3">
                        <input
                            checked={pointerEventsEnabled}
                            className="form-check-input"
                            id="utility-pointer-events"
                            onChange={(event) => setPointerEventsEnabled(event.target.checked)}
                            role="switch"
                            type="checkbox"
                        />
                        <label className="form-check-label" htmlFor="utility-pointer-events">
                            Allow pointer interaction
                        </label>
                    </div>
                    <div className="d-flex flex-wrap align-items-center gap-3">
                        <button
                            className={`btn btn-primary ${pointerClass}`}
                            onClick={() =>
                                setInteractionFeedback(
                                    "Button activated. The pointer event reached this control.",
                                )
                            }
                            type="button"
                        >
                            Test the button
                        </button>
                        <code>{pointerClass}</code>
                        <span aria-live="polite" className="small text-secondary">
                            {interactionFeedback}
                        </span>
                    </div>
                    <p className="small text-secondary mt-3 mb-0">
                        When pointer events are disabled, the button still works from the keyboard.
                        Tab to it and press Enter to compare.
                    </p>
                </div>
            </div>
        );
    }
    if (slug === "link") {
        const linkClasses = [
            `link-${utilityLinkColor}`,
            `link-underline-opacity-${utilityLinkUnderline}`,
            `link-offset-${utilityLinkOffset}`,
            `link-opacity-${utilityLinkOpacity}`,
            utilityLinkHoverUnderline ? "link-underline-opacity-100-hover" : "",
            utilityLinkHoverOpacity ? "link-opacity-100-hover" : "",
        ]
            .filter(Boolean)
            .join(" ");

        return (
            <div className="vstack gap-4">
                <div className="row g-4">
                    <div className="col-lg-5">
                        <h3 className="h6 fw-bold">Style the link</h3>
                        <div className="vstack gap-3">
                            <div>
                                <label className="form-label" htmlFor="utility-link-color">
                                    Link color
                                </label>
                                <select
                                    className="form-select"
                                    id="utility-link-color"
                                    onChange={(event) => setUtilityLinkColor(event.target.value)}
                                    value={utilityLinkColor}
                                >
                                    {[
                                        "primary",
                                        "secondary",
                                        "success",
                                        "danger",
                                        "warning",
                                        "info",
                                        "dark",
                                    ].map((color) => (
                                        <option key={color} value={color}>
                                            {color[0].toUpperCase() + color.slice(1)}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="form-label" htmlFor="utility-link-underline">
                                    Underline opacity
                                </label>
                                <select
                                    className="form-select"
                                    id="utility-link-underline"
                                    onChange={(event) =>
                                        setUtilityLinkUnderline(event.target.value)
                                    }
                                    value={utilityLinkUnderline}
                                >
                                    {["0", "10", "25", "50", "75", "100"].map((value) => (
                                        <option key={value} value={value}>
                                            {value}%
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="form-label" htmlFor="utility-link-offset">
                                    Underline offset
                                </label>
                                <select
                                    className="form-select"
                                    id="utility-link-offset"
                                    onChange={(event) => setUtilityLinkOffset(event.target.value)}
                                    value={utilityLinkOffset}
                                >
                                    {["1", "2", "3"].map((value) => (
                                        <option key={value} value={value}>
                                            Offset {value}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="form-label" htmlFor="utility-link-opacity">
                                    Link opacity
                                </label>
                                <select
                                    className="form-select"
                                    id="utility-link-opacity"
                                    onChange={(event) => setUtilityLinkOpacity(event.target.value)}
                                    value={utilityLinkOpacity}
                                >
                                    {["25", "50", "75", "100"].map((value) => (
                                        <option key={value} value={value}>
                                            {value}%
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="form-check form-switch">
                                <input
                                    checked={utilityLinkHoverUnderline}
                                    className="form-check-input"
                                    id="utility-link-hover-underline"
                                    onChange={(event) =>
                                        setUtilityLinkHoverUnderline(event.target.checked)
                                    }
                                    role="switch"
                                    type="checkbox"
                                />
                                <label
                                    className="form-check-label"
                                    htmlFor="utility-link-hover-underline"
                                >
                                    Underline fully on hover
                                </label>
                            </div>
                            <div className="form-check form-switch">
                                <input
                                    checked={utilityLinkHoverOpacity}
                                    className="form-check-input"
                                    id="utility-link-hover-opacity"
                                    onChange={(event) =>
                                        setUtilityLinkHoverOpacity(event.target.checked)
                                    }
                                    role="switch"
                                    type="checkbox"
                                />
                                <label
                                    className="form-check-label"
                                    htmlFor="utility-link-hover-opacity"
                                >
                                    Full opacity on hover
                                </label>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-7">
                        <h3 className="h6 fw-bold">Live preview</h3>
                        <div className="bg-body-tertiary border rounded-3 p-4 p-md-5">
                            <p className="mb-3">
                                Read the{" "}
                                <a
                                    className={linkClasses}
                                    href="#utility-link-preview"
                                    onClick={(event) => {
                                        event.preventDefault();
                                        setUtilityLinkFeedback(
                                            "Link activated without leaving the demo.",
                                        );
                                    }}
                                >
                                    project guide
                                </a>{" "}
                                to explore the next steps.
                            </p>
                            <p aria-live="polite" className="small text-secondary mb-0">
                                {utilityLinkFeedback}
                            </p>
                        </div>
                        <p className="small text-secondary mt-3 mb-0">
                            Applied classes: <code>{linkClasses}</code>
                        </p>
                        <p className="small text-secondary mt-2 mb-0">
                            Hover or focus the link to test its hover utilities. Click it to see the
                            inline feedback.
                        </p>
                    </div>
                </div>
            </div>
        );
    }
    if (slug === "object-fit") {
        const objectFitClass = `object-fit-${objectFitMode}`;
        const ratioClass = `ratio-${objectFitRatio}`;

        return (
            <div className="vstack gap-4">
                <div className="row g-4">
                    <div className="col-lg-5">
                        <h3 className="h6 fw-bold">Adjust the image frame</h3>
                        <div className="vstack gap-3">
                            <div>
                                <label className="form-label" htmlFor="utility-object-fit-mode">
                                    Object fit
                                </label>
                                <select
                                    className="form-select"
                                    id="utility-object-fit-mode"
                                    onChange={(event) => setObjectFitMode(event.target.value)}
                                    value={objectFitMode}
                                >
                                    <option value="cover">Cover</option>
                                    <option value="contain">Contain</option>
                                    <option value="fill">Fill</option>
                                    <option value="scale">Scale down</option>
                                    <option value="none">None</option>
                                </select>
                            </div>
                            <div>
                                <label className="form-label" htmlFor="utility-object-fit-ratio">
                                    Frame ratio
                                </label>
                                <select
                                    className="form-select"
                                    id="utility-object-fit-ratio"
                                    onChange={(event) => setObjectFitRatio(event.target.value)}
                                    value={objectFitRatio}
                                >
                                    <option value="1x1">Square (1:1)</option>
                                    <option value="4x3">Landscape (4:3)</option>
                                    <option value="16x9">Wide (16:9)</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-7">
                        <h3 className="h6 fw-bold">Live preview</h3>
                        <div
                            className={`ratio ${ratioClass} bg-body-tertiary rounded-3 overflow-hidden`}
                        >
                            <img
                                alt="Mountain landscape used to demonstrate image fitting"
                                className={`w-100 h-100 ${objectFitClass}`}
                                loading="lazy"
                                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80"
                            />
                        </div>
                        <p className="small text-secondary mt-3 mb-0">
                            Applied classes: <code>{objectFitClass}</code> <code>{ratioClass}</code>
                        </p>
                    </div>
                </div>
                <p className="small text-secondary mb-0">
                    Cover fills the frame and crops excess image. Contain shows the whole image,
                    while fill stretches it to the frame.
                </p>
            </div>
        );
    }
    if (slug === "opacity") {
        const opacityClass = `opacity-${opacityUtilityValue}`;

        return (
            <div className="vstack gap-4">
                <div className="row g-4 align-items-center">
                    <div className="col-lg-5">
                        <h3 className="h6 fw-bold">Set element opacity</h3>
                        <label className="form-label" htmlFor="utility-opacity-value">
                            Opacity: {opacityUtilityValue}%
                        </label>
                        <input
                            aria-valuetext={`${opacityUtilityValue} percent`}
                            className="form-range"
                            id="utility-opacity-value"
                            max="100"
                            min="0"
                            onChange={(event) => setOpacityUtilityValue(event.target.value)}
                            step="25"
                            type="range"
                            value={opacityUtilityValue}
                        />
                        <div
                            className="d-flex justify-content-between small text-secondary"
                            aria-hidden="true"
                        >
                            {["0", "25", "50", "75", "100"].map((value) => (
                                <span key={value}>{value}</span>
                            ))}
                        </div>
                    </div>

                    <div className="col-lg-7">
                        <h3 className="h6 fw-bold">Live preview</h3>
                        <div className="bg-warning-subtle rounded-3 p-3 p-md-4">
                            <div
                                aria-live="polite"
                                className={`bg-primary text-white rounded-3 p-4 ${opacityClass}`}
                            >
                                <span className="badge text-bg-light text-primary mb-3">
                                    Opacity utility
                                </span>
                                <h4 className="h5 fw-bold">The whole element fades</h4>
                                <p className="mb-0">
                                    Text and background both use <code>{opacityClass}</code>.
                                </p>
                            </div>
                        </div>
                        <p className="small text-secondary mt-3 mb-0">
                            Applied class: <code>{opacityClass}</code>. The backdrop remains fully
                            visible.
                        </p>
                    </div>
                </div>
            </div>
        );
    }
    if (slug === "overflow") {
        const overflowClass =
            overflowAxis === "all"
                ? `overflow-${overflowMode}`
                : `overflow-${overflowAxis}-${overflowMode}`;
        const contentCount = overflowLongContent ? 8 : 2;

        return (
            <div className="vstack gap-4">
                <div className="row g-4">
                    <div className="col-lg-5">
                        <h3 className="h6 fw-bold">Configure overflow</h3>
                        <div className="vstack gap-3">
                            <div>
                                <label className="form-label" htmlFor="utility-overflow-axis">
                                    Axis
                                </label>
                                <select
                                    className="form-select"
                                    id="utility-overflow-axis"
                                    onChange={(event) => setOverflowAxis(event.target.value)}
                                    value={overflowAxis}
                                >
                                    <option value="all">Both axes</option>
                                    <option value="x">Horizontal (x)</option>
                                    <option value="y">Vertical (y)</option>
                                </select>
                            </div>
                            <div>
                                <label className="form-label" htmlFor="utility-overflow-mode">
                                    Behavior
                                </label>
                                <select
                                    className="form-select"
                                    id="utility-overflow-mode"
                                    onChange={(event) => setOverflowMode(event.target.value)}
                                    value={overflowMode}
                                >
                                    {["auto", "hidden", "scroll", "visible"].map((mode) => (
                                        <option key={mode} value={mode}>
                                            {mode}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <fieldset>
                                <legend className="form-label">Content amount</legend>
                                <div aria-label="Content amount" className="btn-group" role="group">
                                    {[false, true].map((isLong) => (
                                        <button
                                            aria-pressed={overflowLongContent === isLong}
                                            className={`btn ${overflowLongContent === isLong ? "btn-primary" : "btn-outline-primary"}`}
                                            key={String(isLong)}
                                            onClick={() => setOverflowLongContent(isLong)}
                                            type="button"
                                        >
                                            {isLong ? "Long" : "Short"}
                                        </button>
                                    ))}
                                </div>
                            </fieldset>
                        </div>
                    </div>

                    <div className="col-lg-7">
                        <h3 className="h6 fw-bold">Live preview</h3>
                        <div
                            aria-live="polite"
                            className={`${overflowClass} bg-body-tertiary border rounded-3 p-3`}
                            style={{ height: "12rem" }}
                        >
                            {overflowAxis === "x" ? (
                                <div className="d-flex flex-nowrap gap-2 text-nowrap">
                                    {Array.from({ length: contentCount }, (_, index) => (
                                        <span
                                            className="badge text-bg-primary flex-shrink-0 p-3"
                                            key={index}
                                        >
                                            Horizontal item {index + 1}
                                        </span>
                                    ))}
                                </div>
                            ) : (
                                <div className="vstack gap-2">
                                    {Array.from({ length: contentCount }, (_, index) => (
                                        <p className="bg-body border rounded p-2 mb-0" key={index}>
                                            Content line {index + 1}: overflow behavior changes how
                                            this content fits inside the box.
                                        </p>
                                    ))}
                                </div>
                            )}
                        </div>
                        <p className="small text-secondary mt-3 mb-0">
                            Applied class: <code>{overflowClass}</code>. Try long content, then
                            switch between auto, hidden, scroll, and visible.
                        </p>
                    </div>
                </div>
            </div>
        );
    }
    if (slug === "position") {
        const anchorClasses = {
            "top-start": "top-0 start-0",
            "top-center": "top-0 start-50",
            "top-end": "top-0 start-100",
            "middle-start": "top-50 start-0",
            center: "top-50 start-50",
            "middle-end": "top-50 start-100",
            "bottom-start": "top-100 start-0",
            "bottom-center": "top-100 start-50",
            "bottom-end": "top-100 start-100",
        };
        const translateClass = {
            none: "",
            middle: "translate-middle",
            horizontal: "translate-middle-x",
            vertical: "translate-middle-y",
        }[positionTranslate];
        const positionedClass =
            `position-absolute ${anchorClasses[positionAnchor]} ${translateClass}`.trim();

        return (
            <div className="row g-4">
                <div className="col-lg-5">
                    <h3 className="h6 fw-bold">Configure placement</h3>
                    <div className="vstack gap-3">
                        <div>
                            <label className="form-label" htmlFor="utility-position-anchor">
                                Anchor
                            </label>
                            <select
                                className="form-select"
                                id="utility-position-anchor"
                                onChange={(event) => setPositionAnchor(event.target.value)}
                                value={positionAnchor}
                            >
                                {Object.keys(anchorClasses).map((anchor) => (
                                    <option key={anchor} value={anchor}>
                                        {anchor.split("-").join(" ")}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="form-label" htmlFor="utility-position-translate">
                                Translate
                            </label>
                            <select
                                className="form-select"
                                id="utility-position-translate"
                                onChange={(event) => setPositionTranslate(event.target.value)}
                                value={positionTranslate}
                            >
                                <option value="none">None</option>
                                <option value="middle">Both axes</option>
                                <option value="horizontal">Horizontal axis</option>
                                <option value="vertical">Vertical axis</option>
                            </select>
                        </div>
                        <div>
                            <label className="form-label" htmlFor="utility-position-label">
                                Element label
                            </label>
                            <input
                                className="form-control"
                                id="utility-position-label"
                                onChange={(event) => setPositionLabel(event.target.value)}
                                value={positionLabel}
                            />
                        </div>
                    </div>
                </div>
                <div className="col-lg-7">
                    <h3 className="h6 fw-bold">Live preview</h3>
                    <div
                        aria-label="Positioning preview area"
                        className="position-relative bg-body-tertiary border rounded-3 p-4"
                        style={{ minHeight: "16rem" }}
                    >
                        <div
                            className="d-flex h-100 flex-column justify-content-center align-items-center text-center"
                            style={{ minHeight: "12rem" }}
                        >
                            <span className="badge text-bg-secondary mb-2">
                                position-relative parent
                            </span>
                            <p className="mb-0">The badge is anchored to this container.</p>
                        </div>
                        <span className={`${positionedClass} badge text-bg-primary p-2`}>
                            {positionLabel || "Positioned element"}
                        </span>
                    </div>
                    <p className="small text-secondary mt-3 mb-0">
                        Applied classes: <code>{positionedClass}</code>. The parent uses{" "}
                        <code>position-relative</code> as the anchor.
                    </p>
                </div>
            </div>
        );
    }
    if (slug === "shadows") {
        const shadowClass = shadowLevel === "default" ? "shadow" : `shadow-${shadowLevel}`;

        return (
            <div className="row g-4">
                <div className="col-lg-5">
                    <h3 className="h6 fw-bold">Configure the shadow</h3>
                    <div className="vstack gap-3">
                        <div>
                            <label className="form-label" htmlFor="utility-shadow-level">
                                Shadow level
                            </label>
                            <select
                                className="form-select"
                                id="utility-shadow-level"
                                onChange={(event) => setShadowLevel(event.target.value)}
                                value={shadowLevel}
                            >
                                <option value="none">None</option>
                                <option value="sm">Small</option>
                                <option value="default">Default</option>
                                <option value="lg">Large</option>
                            </select>
                        </div>
                        <div>
                            <label className="form-label" htmlFor="utility-shadow-surface">
                                Surface color
                            </label>
                            <select
                                className="form-select"
                                id="utility-shadow-surface"
                                onChange={(event) => setShadowSurface(event.target.value)}
                                value={shadowSurface}
                            >
                                <option value="body-tertiary">Neutral</option>
                                <option value="primary-subtle">Primary tint</option>
                                <option value="success-subtle">Success tint</option>
                                <option value="warning-subtle">Warning tint</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div className="col-lg-7">
                    <h3 className="h6 fw-bold">Live preview</h3>
                    <div
                        aria-live="polite"
                        className={`card ${shadowClass} bg-${shadowSurface} border-0`}
                    >
                        <div className="card-body p-4">
                            <span className="badge text-bg-dark mb-3">{shadowClass}</span>
                            <h4 className="h5 card-title">A surface with depth</h4>
                            <p className="card-text mb-0">
                                Change the shadow level and background tint to compare how Bootstrap
                                elevation utilities affect this card.
                            </p>
                        </div>
                    </div>
                    <p className="small text-secondary mt-3 mb-0">
                        Applied classes: <code>{shadowClass}</code> and{" "}
                        <code>bg-{shadowSurface}</code>.
                    </p>
                </div>
            </div>
        );
    }
    if (slug === "sizing") {
        const widthClass = sizingWidth === "auto" ? "w-auto" : `w-${sizingWidth}`;
        const heightClass = sizingHeight === "auto" ? "h-auto" : `h-${sizingHeight}`;

        return (
            <div className="row g-4">
                <div className="col-lg-5">
                    <h3 className="h6 fw-bold">Adjust the dimensions</h3>
                    <div className="vstack gap-3">
                        <div>
                            <label className="form-label" htmlFor="utility-sizing-width">
                                Width utility
                            </label>
                            <select
                                className="form-select"
                                id="utility-sizing-width"
                                onChange={(event) => setSizingWidth(event.target.value)}
                                value={sizingWidth}
                            >
                                <option value="25">25% (w-25)</option>
                                <option value="50">50% (w-50)</option>
                                <option value="75">75% (w-75)</option>
                                <option value="100">100% (w-100)</option>
                                <option value="auto">Auto (w-auto)</option>
                            </select>
                        </div>
                        <div>
                            <label className="form-label" htmlFor="utility-sizing-height">
                                Height utility
                            </label>
                            <select
                                className="form-select"
                                id="utility-sizing-height"
                                onChange={(event) => setSizingHeight(event.target.value)}
                                value={sizingHeight}
                            >
                                <option value="25">25% (h-25)</option>
                                <option value="50">50% (h-50)</option>
                                <option value="75">75% (h-75)</option>
                                <option value="100">100% (h-100)</option>
                                <option value="auto">Auto (h-auto)</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div className="col-lg-7">
                    <h3 className="h6 fw-bold">Live preview</h3>
                    <div
                        aria-label="Sizing preview area"
                        className="bg-body-tertiary border rounded-3 p-3"
                        style={{ height: "16rem" }}
                    >
                        <div className="d-flex h-100 align-items-end">
                            <div
                                className={`${widthClass} ${heightClass} d-flex align-items-center justify-content-center rounded-3 bg-primary text-white p-3`}
                            >
                                <span className="text-center">
                                    {widthClass} · {heightClass}
                                </span>
                            </div>
                        </div>
                    </div>
                    <p className="small text-secondary mt-3 mb-0">
                        Applied classes: <code>{widthClass}</code> and <code>{heightClass}</code>.
                        Height percentages use the fixed-height parent as their reference.
                    </p>
                </div>
            </div>
        );
    }
    if (slug === "spacing") {
        const paddingClass = `p-${spacingPadding}`;
        const marginClass = `m-${spacingMargin}`;
        const gapClass = `gap-${spacingGap}`;

        return (
            <div className="row g-4">
                <div className="col-lg-5">
                    <h3 className="h6 fw-bold">Adjust spacing</h3>
                    <div className="vstack gap-3">
                        <div>
                            <label className="form-label" htmlFor="utility-spacing-padding">
                                Container padding
                            </label>
                            <select
                                className="form-select"
                                id="utility-spacing-padding"
                                onChange={(event) => setSpacingPadding(event.target.value)}
                                value={spacingPadding}
                            >
                                {[0, 1, 2, 3, 4, 5].map((value) => (
                                    <option key={value} value={value}>
                                        p-{value}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="form-label" htmlFor="utility-spacing-margin">
                                Item margin
                            </label>
                            <select
                                className="form-select"
                                id="utility-spacing-margin"
                                onChange={(event) => setSpacingMargin(event.target.value)}
                                value={spacingMargin}
                            >
                                {[0, 1, 2, 3, 4, 5].map((value) => (
                                    <option key={value} value={value}>
                                        m-{value}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="form-label" htmlFor="utility-spacing-gap">
                                Flex gap
                            </label>
                            <select
                                className="form-select"
                                id="utility-spacing-gap"
                                onChange={(event) => setSpacingGap(event.target.value)}
                                value={spacingGap}
                            >
                                {[0, 1, 2, 3, 4, 5].map((value) => (
                                    <option key={value} value={value}>
                                        gap-{value}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>
                <div className="col-lg-7">
                    <h3 className="h6 fw-bold">Live preview</h3>
                    <div
                        aria-label="Spacing preview area"
                        className={`d-flex flex-wrap align-content-start ${gapClass} ${paddingClass} bg-body-tertiary border rounded-3`}
                        style={{ minHeight: "15rem" }}
                    >
                        {["First item", "Second item", "Third item"].map((item) => (
                            <div
                                className={`${marginClass} rounded-3 bg-primary text-white p-3`}
                                key={item}
                            >
                                {item}
                            </div>
                        ))}
                    </div>
                    <p className="small text-secondary mt-3 mb-0">
                        Applied classes: <code>{paddingClass}</code>, <code>{marginClass}</code>,
                        and <code>{gapClass}</code>.
                    </p>
                </div>
            </div>
        );
    }
    if (slug === "text") {
        const overflowClass = textOverflowMode === "wrap" ? "" : `text-${textOverflowMode}`;
        const textClass = [
            `text-${textAlignment}`,
            `fs-${textSize}`,
            `fw-${textWeight}`,
            textTransform === "none" ? "" : `text-${textTransform}`,
            `text-${textColor}`,
            `lh-${textLineHeight}`,
            overflowClass,
        ]
            .filter(Boolean)
            .join(" ");

        return (
            <div className="row g-4">
                <div className="col-lg-5">
                    <h3 className="h6 fw-bold">Configure text</h3>
                    <div className="vstack gap-3">
                        <div>
                            <label className="form-label" htmlFor="utility-text-content">
                                Sample text
                            </label>
                            <textarea
                                className="form-control"
                                id="utility-text-content"
                                onChange={(event) => setUtilityText(event.target.value)}
                                rows="3"
                                value={utilityText}
                            />
                        </div>
                        <div className="row g-3">
                            <div className="col-sm-6">
                                <label className="form-label" htmlFor="utility-text-alignment">
                                    Alignment
                                </label>
                                <select
                                    className="form-select"
                                    id="utility-text-alignment"
                                    onChange={(event) => setTextAlignment(event.target.value)}
                                    value={textAlignment}
                                >
                                    {["start", "center", "end"].map((value) => (
                                        <option key={value} value={value}>
                                            {value}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="col-sm-6">
                                <label className="form-label" htmlFor="utility-text-size">
                                    Font size
                                </label>
                                <select
                                    className="form-select"
                                    id="utility-text-size"
                                    onChange={(event) => setTextSize(event.target.value)}
                                    value={textSize}
                                >
                                    {[1, 2, 3, 4, 5, 6].map((value) => (
                                        <option key={value} value={value}>
                                            fs-{value}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="col-sm-6">
                                <label className="form-label" htmlFor="utility-text-weight">
                                    Font weight
                                </label>
                                <select
                                    className="form-select"
                                    id="utility-text-weight"
                                    onChange={(event) => setTextWeight(event.target.value)}
                                    value={textWeight}
                                >
                                    <option value="light">Light</option>
                                    <option value="normal">Normal</option>
                                    <option value="medium">Medium</option>
                                    <option value="semibold">Semibold</option>
                                    <option value="bold">Bold</option>
                                </select>
                            </div>
                            <div className="col-sm-6">
                                <label className="form-label" htmlFor="utility-text-transform">
                                    Transform
                                </label>
                                <select
                                    className="form-select"
                                    id="utility-text-transform"
                                    onChange={(event) => setTextTransform(event.target.value)}
                                    value={textTransform}
                                >
                                    <option value="none">As typed</option>
                                    <option value="lowercase">Lowercase</option>
                                    <option value="uppercase">Uppercase</option>
                                    <option value="capitalize">Capitalize</option>
                                </select>
                            </div>
                            <div className="col-sm-6">
                                <label className="form-label" htmlFor="utility-text-color">
                                    Text color
                                </label>
                                <select
                                    className="form-select"
                                    id="utility-text-color"
                                    onChange={(event) => setTextColor(event.target.value)}
                                    value={textColor}
                                >
                                    {[
                                        "body",
                                        "primary",
                                        "secondary",
                                        "success",
                                        "danger",
                                        "warning",
                                    ].map((value) => (
                                        <option key={value} value={value}>
                                            {value}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="col-sm-6">
                                <label className="form-label" htmlFor="utility-text-line-height">
                                    Line height
                                </label>
                                <select
                                    className="form-select"
                                    id="utility-text-line-height"
                                    onChange={(event) => setTextLineHeight(event.target.value)}
                                    value={textLineHeight}
                                >
                                    {["1", "sm", "base", "lg"].map((value) => (
                                        <option key={value} value={value}>
                                            lh-{value}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="col-sm-6">
                                <label className="form-label" htmlFor="utility-text-overflow">
                                    Wrapping
                                </label>
                                <select
                                    className="form-select"
                                    id="utility-text-overflow"
                                    onChange={(event) => setTextOverflowMode(event.target.value)}
                                    value={textOverflowMode}
                                >
                                    <option value="wrap">Wrap normally</option>
                                    <option value="break">Break long words</option>
                                    <option value="truncate">Truncate to one line</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-7">
                    <h3 className="h6 fw-bold">Live preview</h3>
                    <div aria-live="polite" className="bg-body-tertiary border rounded-3 p-4">
                        <p className={`${textClass} mb-0`} style={{ minHeight: "7rem" }}>
                            {utilityText || "Your sample text will appear here."}
                        </p>
                    </div>
                    <p className="small text-secondary mt-3 mb-0">
                        Applied classes: <code>{textClass}</code>.
                    </p>
                </div>
            </div>
        );
    }
    if (slug === "vertical-align") {
        const alignmentClass = `align-${verticalAlignment}`;
        const markerClass = `d-inline-block ${alignmentClass} fs-${verticalMarkerSize} badge text-bg-primary`;

        return (
            <div className="row g-4">
                <div className="col-lg-5">
                    <h3 className="h6 fw-bold">Configure alignment</h3>
                    <div className="vstack gap-3">
                        <div>
                            <label className="form-label" htmlFor="utility-vertical-alignment">
                                Vertical alignment
                            </label>
                            <select
                                className="form-select"
                                id="utility-vertical-alignment"
                                onChange={(event) => setVerticalAlignment(event.target.value)}
                                value={verticalAlignment}
                            >
                                {[
                                    "baseline",
                                    "top",
                                    "middle",
                                    "bottom",
                                    "text-top",
                                    "text-bottom",
                                    "sub",
                                    "super",
                                ].map((value) => (
                                    <option key={value} value={value}>
                                        {value}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="form-label" htmlFor="utility-vertical-size">
                                Marker size
                            </label>
                            <select
                                className="form-select"
                                id="utility-vertical-size"
                                onChange={(event) => setVerticalMarkerSize(event.target.value)}
                                value={verticalMarkerSize}
                            >
                                {[1, 2, 3, 4, 5, 6].map((value) => (
                                    <option key={value} value={value}>
                                        fs-{value}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>
                <div className="col-lg-7">
                    <h3 className="h6 fw-bold">Live preview</h3>
                    <div aria-live="polite" className="bg-body-tertiary border rounded-3 p-4">
                        <p className="fs-3 mb-0">
                            Baseline text <span className={markerClass}>Marker</span> continues on
                            the same line.
                        </p>
                    </div>
                    <p className="small text-secondary mt-3 mb-0">
                        Applied classes: <code>d-inline-block</code> and{" "}
                        <code>{alignmentClass}</code>. Change marker size to see how its position
                        relates to the text baseline.
                    </p>
                </div>
            </div>
        );
    }
    if (slug === "visibility") {
        const visibilityClass = visibilityMode === "display-none" ? "d-none" : visibilityMode;
        const visibilityExplanation =
            visibilityMode === "invisible"
                ? "The element is hidden, but its layout space remains."
                : visibilityMode === "display-none"
                  ? "The element is removed from layout, so the other items move together."
                  : "The element is visible and takes up its normal layout space.";

        return (
            <div className="vstack gap-4">
                <div>
                    <h3 className="h6 fw-bold">Choose visibility</h3>
                    <div aria-label="Visibility mode" className="btn-group flex-wrap" role="group">
                        {[
                            ["visible", "Visible"],
                            ["invisible", "Invisible"],
                            ["display-none", "Display none"],
                        ].map(([value, label]) => (
                            <button
                                aria-pressed={visibilityMode === value}
                                className={`btn ${visibilityMode === value ? "btn-primary" : "btn-outline-primary"}`}
                                key={value}
                                onClick={() => setVisibilityMode(value)}
                                type="button"
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                </div>
                <div
                    aria-live="polite"
                    className="d-flex flex-wrap align-items-center gap-3 bg-body-tertiary border rounded-3 p-4"
                >
                    <span className="badge text-bg-secondary p-3">Before</span>
                    <span className={`${visibilityClass} badge text-bg-primary p-3`}>
                        Target element
                    </span>
                    <span className="badge text-bg-success p-3">After</span>
                </div>
                <p className="small text-secondary mb-0">
                    Applied class: <code>{visibilityClass}</code>. {visibilityExplanation}
                </p>
            </div>
        );
    }
    if (slug === "z-index") {
        const firstLayerClass = `z-${zIndexFirst}`;
        const secondLayerClass = `z-${zIndexSecond}`;

        return (
            <div className="row g-4">
                <div className="col-lg-5">
                    <h3 className="h6 fw-bold">Set layer order</h3>
                    <div className="vstack gap-3">
                        <div>
                            <label className="form-label" htmlFor="utility-z-index-first">
                                Blue layer
                            </label>
                            <select
                                className="form-select"
                                id="utility-z-index-first"
                                onChange={(event) => setZIndexFirst(event.target.value)}
                                value={zIndexFirst}
                            >
                                {[0, 1, 2, 3].map((value) => (
                                    <option key={value} value={value}>
                                        z-{value}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="form-label" htmlFor="utility-z-index-second">
                                Green layer
                            </label>
                            <select
                                className="form-select"
                                id="utility-z-index-second"
                                onChange={(event) => setZIndexSecond(event.target.value)}
                                value={zIndexSecond}
                            >
                                {[0, 1, 2, 3].map((value) => (
                                    <option key={value} value={value}>
                                        z-{value}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>
                <div className="col-lg-7">
                    <h3 className="h6 fw-bold">Live preview</h3>
                    <div
                        aria-label="Overlapping z-index layers"
                        className="position-relative bg-body-tertiary border rounded-3 overflow-hidden"
                        style={{ height: "16rem" }}
                    >
                        <div
                            className={`position-absolute top-50 start-50 translate-middle ${firstLayerClass} w-50 rounded-3 bg-primary p-4 text-white shadow`}
                        >
                            <span className="badge text-bg-light text-primary mb-2">
                                Blue layer · {firstLayerClass}
                            </span>
                            <p className="mb-0">Positioned layer one</p>
                        </div>
                        <div
                            className={`position-absolute top-50 start-50 translate-middle mt-5 ms-5 ${secondLayerClass} w-50 rounded-3 bg-success p-4 text-white shadow`}
                        >
                            <span className="badge text-bg-light text-success mb-2">
                                Green layer · {secondLayerClass}
                            </span>
                            <p className="mb-0">Positioned layer two</p>
                        </div>
                    </div>
                    <p className="small text-secondary mt-3 mb-0">
                        Change both z-index utilities to see which positioned layer appears on top.
                        Higher values stack above lower values within the same stacking context.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="alert alert-secondary mb-0">
            This utility family is documented above; use its class pattern directly in your layout.
        </div>
    );
};

const TopicDemo = ({ topic }) => (
    <div className="vstack gap-3">
        {topic.group === "components" ? (
            <ComponentDemo slug={topic.slug} />
        ) : (
            <UtilityDemo slug={topic.slug} />
        )}
    </div>
);

export default TopicDemo;
