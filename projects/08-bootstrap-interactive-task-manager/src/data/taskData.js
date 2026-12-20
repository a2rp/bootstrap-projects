export const storageKey = "taskflow.tasks.v1";

export const taskCategories = ["Work", "Personal", "Learning", "Health"];

export const taskPriorities = ["Low", "Medium", "High"];

export const taskStatusFilters = [
    { id: "all", label: "All tasks" },
    { id: "active", label: "To do" },
    { id: "completed", label: "Completed" },
];

export const starterTasks = [
    {
        id: "sample-weekly-plan",
        title: "Plan the week ahead",
        description: "Choose three priorities and make space for focused work.",
        category: "Work",
        priority: "High",
        dueDate: "",
        completed: false,
        createdAt: "2026-12-20T08:00:00.000Z",
    },
    {
        id: "sample-walk",
        title: "Make time for a weekend walk",
        description: "Pick a trail and invite someone along.",
        category: "Personal",
        priority: "Medium",
        dueDate: "",
        completed: false,
        createdAt: "2026-12-20T08:05:00.000Z",
    },
    {
        id: "sample-setup",
        title: "Set up the Taskflow workspace",
        description: "A completed example so you can try the status filter.",
        category: "Learning",
        priority: "Low",
        dueDate: "",
        completed: true,
        createdAt: "2026-12-20T07:55:00.000Z",
    },
];
