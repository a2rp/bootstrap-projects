export const componentGroups = [
    {
        id: "buttons",
        title: "Buttons",
        description: "A clear action hierarchy for primary, secondary, and quiet actions.",
        snippet:
            '<button class="btn btn-primary">Create workspace</button>\n<button class="btn btn-outline-secondary">Preview</button>',
    },
    {
        id: "badges-alerts",
        title: "Badges and alerts",
        description: "Compact status signals with text labels and semantic color.",
        snippet:
            '<span class="badge text-bg-success">Published</span>\n<div class="alert alert-primary">Your changes are saved.</div>',
    },
    {
        id: "cards",
        title: "Cards",
        description: "Flexible surfaces for grouped content and actions.",
        snippet:
            '<div class="card"><div class="card-body">\n  <h3 class="card-title">Workspace overview</h3>\n  <p class="card-text">A reusable content surface.</p>\n</div></div>',
    },
    {
        id: "tabs-accordion",
        title: "Tabs and accordion",
        description: "Progressive disclosure patterns for related content.",
        snippet:
            '<button class="nav-link active">Overview</button>\n<div class="accordion-item">...</div>',
    },
];

export const formSnippet =
    '<label class="form-label" for="email">Work email</label>\n<input class="form-control" id="email" type="email" placeholder="you@company.com">';
