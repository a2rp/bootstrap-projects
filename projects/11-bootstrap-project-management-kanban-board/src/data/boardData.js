export const boardColumns = [
    { id: "backlog", title: "Backlog", tone: "secondary", description: "Ready to be picked up" },
    { id: "in-progress", title: "In progress", tone: "primary", description: "Work happening now" },
    { id: "review", title: "In review", tone: "warning", description: "Waiting for a fresh look" },
    { id: "done", title: "Done", tone: "success", description: "Shipped and completed" },
];

export const priorities = [
    { value: "urgent", label: "Urgent", tone: "danger" },
    { value: "high", label: "High", tone: "warning" },
    { value: "medium", label: "Medium", tone: "primary" },
    { value: "low", label: "Low", tone: "secondary" },
];

export const labelOptions = ["Design", "Engineering", "Content", "Research", "Marketing"];

export const assignees = [
    { id: "ashish", name: "Ashish Ranjan", initials: "AR", avatar: "/logo.png" },
    { id: "maya", name: "Maya Patel", initials: "MP" },
    { id: "jordan", name: "Jordan Lee", initials: "JL" },
    { id: "sam", name: "Sam Rivera", initials: "SR" },
];

export const demoTasks = [
    {
        id: "task-101",
        title: "Map the first-run experience",
        description:
            "Outline the key steps from workspace invite to a team's first completed task.",
        status: "backlog",
        priority: "high",
        assigneeId: "maya",
        dueDate: "2026-12-24",
        labels: ["Research", "Design"],
        completed: false,
    },
    {
        id: "task-102",
        title: "Write the launch announcement",
        description: "Prepare a short product update for the customer newsletter.",
        status: "backlog",
        priority: "medium",
        assigneeId: "sam",
        dueDate: "2026-12-27",
        labels: ["Content", "Marketing"],
        completed: false,
    },
    {
        id: "task-103",
        title: "Build the team settings panel",
        description: "Add member roles, invitation status, and a clear save state.",
        status: "in-progress",
        priority: "urgent",
        assigneeId: "ashish",
        dueDate: "2026-12-22",
        labels: ["Engineering"],
        completed: false,
    },
    {
        id: "task-104",
        title: "Polish mobile navigation",
        description: "Check the drawer behavior and make the primary actions easy to reach.",
        status: "in-progress",
        priority: "high",
        assigneeId: "jordan",
        dueDate: "2026-12-23",
        labels: ["Design", "Engineering"],
        completed: false,
    },
    {
        id: "task-105",
        title: "Review empty-state illustrations",
        description: "Choose a direction that feels useful without adding visual noise.",
        status: "review",
        priority: "low",
        assigneeId: "maya",
        dueDate: "2026-12-21",
        labels: ["Design"],
        completed: false,
    },
    {
        id: "task-106",
        title: "Add keyboard shortcuts to the guide",
        description: "Document the shortcuts available in the workspace demo.",
        status: "review",
        priority: "medium",
        assigneeId: "sam",
        dueDate: "2026-12-22",
        labels: ["Content"],
        completed: false,
    },
    {
        id: "task-107",
        title: "Set up the project workspace",
        description: "Create the initial board and agree on the team's workflow.",
        status: "done",
        priority: "medium",
        assigneeId: "ashish",
        dueDate: "2026-12-18",
        labels: ["Engineering"],
        completed: true,
    },
    {
        id: "task-108",
        title: "Collect onboarding feedback",
        description: "Summarize early feedback and group the follow-up opportunities.",
        status: "done",
        priority: "low",
        assigneeId: "jordan",
        dueDate: "2026-12-17",
        labels: ["Research"],
        completed: true,
    },
];
