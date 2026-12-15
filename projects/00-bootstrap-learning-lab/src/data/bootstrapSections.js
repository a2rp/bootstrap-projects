const docs = "https://getbootstrap.com/docs/5.3/";

const links = (section, entries) =>
    entries.map(([label, path]) => ({
        label,
        description: `getbootstrap.com/docs/5.3/${section}/${path}`,
        url: `${docs}${section}/${path}`,
    }));

const sectionData = [
    {
        title: "GETTING STARTED",
        icon: "start",
        items: links("getting-started", [
            ["Introduction", "introduction/"],
            ["Download", "download/"],
            ["Contents", "contents/"],
            ["Browsers & devices", "browsers-devices/"],
            ["JavaScript", "javascript/"],
            ["Build tools", "build-tools/"],
            ["Webpack", "webpack/"],
            ["Parcel", "parcel/"],
            ["Vite", "vite/"],
            ["Accessibility", "accessibility/"],
            ["Responsive font sizes", "rfs/"],
            ["Right-to-left support", "rtl/"],
        ]),
    },
    {
        title: "LAYOUT",
        icon: "layout",
        items: links("layout", [
            ["Breakpoints", "breakpoints/"],
            ["Containers", "containers/"],
            ["Grid system", "grid/"],
            ["Columns", "columns/"],
            ["Gutters", "gutters/"],
            ["CSS Grid", "css-grid/"],
            ["Layout utilities", "utilities/"],
        ]),
    },
    {
        title: "CONTENT",
        icon: "content",
        items: links("content", [
            ["Reboot", "reboot/"],
            ["Typography", "typography/"],
            ["Images", "images/"],
            ["Tables", "tables/"],
            ["Figures", "figures/"],
        ]),
    },
    {
        title: "FORMS",
        icon: "forms",
        items: links("forms", [
            ["Overview", "overview/"],
            ["Form controls", "form-control/"],
            ["Select", "select/"],
            ["Checks & radios", "checks-radios/"],
            ["Range", "range/"],
            ["Input group", "input-group/"],
            ["Floating labels", "floating-labels/"],
            ["Form layout", "layout/"],
            ["Validation", "validation/"],
        ]),
    },
    {
        title: "COMPONENTS",
        icon: "components",
        items: links("components", [
            ["Accordion", "accordion/"],
            ["Alerts", "alerts/"],
            ["Badge", "badge/"],
            ["Breadcrumb", "breadcrumb/"],
            ["Buttons", "buttons/"],
            ["Button group", "button-group/"],
            ["Cards", "card/"],
            ["Carousel", "carousel/"],
            ["Close button", "close-button/"],
            ["Collapse", "collapse/"],
            ["Dropdowns", "dropdowns/"],
            ["List group", "list-group/"],
            ["Modal", "modal/"],
            ["Navbar", "navbar/"],
            ["Navs and tabs", "navs-and-tabs/"],
            ["Offcanvas", "offcanvas/"],
            ["Pagination", "pagination/"],
            ["Placeholders", "placeholders/"],
            ["Popovers", "popovers/"],
            ["Progress", "progress/"],
            ["Scrollspy", "scrollspy/"],
            ["Spinners", "spinners/"],
            ["Toasts", "toasts/"],
            ["Tooltips", "tooltips/"],
        ]),
    },
    {
        title: "HELPERS",
        icon: "helpers",
        items: links("helpers", [
            ["Clearfix", "clearfix/"],
            ["Color & background", "color-background/"],
            ["Colored links", "colored-links/"],
            ["Focus ring", "focus-ring/"],
            ["Icon link", "icon-link/"],
            ["Ratio", "ratio/"],
            ["Position", "position/"],
            ["Stacks", "stacks/"],
            ["Stretched link", "stretched-link/"],
            ["Text truncation", "text-truncation/"],
            ["Vertical rule", "vertical-rule/"],
            ["Visually hidden", "visually-hidden/"],
        ]),
    },
    {
        title: "UTILITIES",
        icon: "utilities",
        items: links("utilities", [
            ["Utility API", "api/"],
            ["Background", "background/"],
            ["Borders", "borders/"],
            ["Colors", "colors/"],
            ["Display", "display/"],
            ["Flex", "flex/"],
            ["Float", "float/"],
            ["Interactions", "interactions/"],
            ["Link", "link/"],
            ["Object fit", "object-fit/"],
            ["Opacity", "opacity/"],
            ["Overflow", "overflow/"],
            ["Position", "position/"],
            ["Shadows", "shadows/"],
            ["Sizing", "sizing/"],
            ["Spacing", "spacing/"],
            ["Text", "text/"],
            ["Vertical alignment", "vertical-align/"],
            ["Visibility", "visibility/"],
            ["Z-index", "z-index/"],
        ]),
    },
    {
        title: "CUSTOMIZE & EXTEND",
        icon: "customize",
        items: [
            ...links("customize", [
                ["Customization overview", "overview/"],
                ["Sass", "sass/"],
                ["Options", "options/"],
                ["Color system", "color/"],
                ["Color modes", "color-modes/"],
                ["Component customization", "components/"],
                ["CSS variables", "css-variables/"],
                ["Optimize", "optimize/"],
            ]),
            {
                label: "Extending Bootstrap",
                description: "getbootstrap.com/docs/5.3/extend/approach",
                url: `${docs}extend/approach/`,
            },
        ],
    },
    {
        title: "EXAMPLES & UPGRADING",
        icon: "examples",
        items: [
            {
                label: "Examples",
                description: "getbootstrap.com/docs/5.3/examples",
                url: `${docs}examples/`,
            },
            {
                label: "Migration to v5",
                description: "getbootstrap.com/docs/5.3/migration",
                url: `${docs}migration/`,
            },
        ],
    },
];

const slugify = (value) =>
    value
        .toLowerCase()
        .replace(/&/g, "and")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

export const bootstrapSections = sectionData.map((section) => {
    const slug = slugify(section.title);
    const to = `/${slug}`;

    return {
        ...section,
        slug,
        to,
        items: section.items.map((item) => {
            const itemSlug = slugify(item.label);

            return {
                ...item,
                slug: itemSlug,
                to: `${to}/${itemSlug}`,
            };
        }),
    };
});
