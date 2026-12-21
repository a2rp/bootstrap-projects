const components = [
    [
        "accordion",
        "Accordion",
        "Group collapsible content into a compact, keyboard-operable disclosure pattern.",
    ],
    [
        "alerts",
        "Alerts",
        "Show contextual feedback messages with accessible status and alert roles.",
    ],
    ["badge", "Badge", "Add compact labels and counts to headings, links, and controls."],
    [
        "breadcrumb",
        "Breadcrumb",
        "Show the current location in a hierarchy with semantic navigation.",
    ],
    ["buttons", "Buttons", "Use contextual, outline, link, and size variants for clear actions."],
    ["button-group", "Button group", "Present related actions or exclusive choices together."],
    ["cards", "Cards", "Combine content, images, actions, and metadata in flexible containers."],
    [
        "carousel",
        "Carousel",
        "Cycle through slides with controls, indicators, and accessible labels.",
    ],
    [
        "close-button",
        "Close button",
        "Provide a consistent dismiss control for alerts and overlays.",
    ],
    ["collapse", "Collapse", "Show and hide content in response to a button or link."],
    ["dropdowns", "Dropdowns", "Reveal a menu of actions with Bootstrap's dropdown behavior."],
    ["list-group", "List group", "Display related items as a compact list or selectable menu."],
    ["modal", "Modal", "Focus attention on a dialog with a backdrop and clear close actions."],
    ["navbar", "Navbar", "Build a responsive navigation header that collapses on smaller screens."],
    [
        "navs-and-tabs",
        "Navs and tabs",
        "Organize related views with navigation links or tabbed panels.",
    ],
    [
        "offcanvas",
        "Offcanvas",
        "Reveal a dismissible side panel for navigation or supporting content.",
    ],
    ["pagination", "Pagination", "Let users move through a sequence of result pages."],
    ["placeholders", "Placeholders", "Show loading skeletons while content is being prepared."],
    ["popovers", "Popovers", "Attach a richer contextual overlay to a control."],
    ["progress", "Progress", "Communicate completion or ongoing work with a progress indicator."],
    ["scrollspy", "Scrollspy", "Update navigation state as the reader moves through sections."],
    ["spinners", "Spinners", "Indicate that an action or data request is still in progress."],
    ["toasts", "Toasts", "Show brief, non-blocking status messages that can be dismissed."],
    ["tooltips", "Tooltips", "Reveal short hints on focus or hover without adding visual clutter."],
].map(([slug, title, description]) => ({ slug, title, description }));

const utilities = [
    ["api", "Utility API", "Understand how Bootstrap generates utility classes from Sass maps."],
    ["background", "Background", "Apply contextual background colors and opacity variants."],
    ["borders", "Borders", "Control border sides, colors, radius, and thickness."],
    ["colors", "Colors", "Set text and background colors with theme palette utilities."],
    ["display", "Display", "Show or hide elements at chosen responsive breakpoints."],
    ["flex", "Flex", "Align, order, wrap, and distribute items with responsive flex utilities."],
    ["float", "Float", "Float elements at different breakpoints and clear their surroundings."],
    [
        "interactions",
        "Interactions",
        "Control text selection and pointer events with utility classes.",
    ],
    ["link", "Link", "Style link underline, underline offset, and opacity."],
    ["object-fit", "Object fit", "Control how replaced content fills its frame."],
    ["opacity", "Opacity", "Adjust the transparency of an element with predefined values."],
    ["overflow", "Overflow", "Choose how content behaves when it exceeds its box."],
    [
        "position",
        "Position",
        "Place elements with position, edge, translate, and stacking utilities.",
    ],
    ["shadows", "Shadows", "Add or remove elevation with shadow utilities."],
    ["sizing", "Sizing", "Set width, height, and viewport-relative dimensions."],
    ["spacing", "Spacing", "Apply responsive margin and padding across axes and breakpoints."],
    ["text", "Text", "Control alignment, wrapping, transform, weight, and line height."],
    ["vertical-align", "Vertical alignment", "Align inline and table-cell content vertically."],
    ["visibility", "Visibility", "Toggle visibility while preserving an element's layout space."],
    ["z-index", "Z-index", "Manage stacking order for positioned and overlay elements."],
].map(([slug, title, description]) => ({ slug, title, description }));

export const topicGroups = [
    {
        slug: "components",
        title: "Components",
        description: "Interactive Bootstrap UI patterns, shown in context.",
        topics: components,
    },
    {
        slug: "utilities",
        title: "Utilities",
        description: "Small Bootstrap classes for layout, spacing, text, and behavior.",
        topics: utilities,
    },
];

export const allTopics = topicGroups.flatMap((group) =>
    group.topics.map((topic) => ({
        ...topic,
        group: group.slug,
        groupTitle: group.title,
        to: `/${group.slug}/${topic.slug}`,
    })),
);

export const findTopic = (groupSlug, topicSlug) =>
    allTopics.find((topic) => topic.group === groupSlug && topic.slug === topicSlug);
