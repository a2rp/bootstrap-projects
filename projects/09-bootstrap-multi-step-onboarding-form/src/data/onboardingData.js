export const onboardingSteps = [
    {
        id: "account",
        label: "Account details",
        shortLabel: "Account",
        description: "Tell us where to reach you and what to call you.",
    },
    {
        id: "profile",
        label: "Your profile",
        shortLabel: "Profile",
        description: "Share a little context so the workspace can fit your role.",
    },
    {
        id: "preferences",
        label: "Preferences",
        shortLabel: "Preferences",
        description: "Choose the topics you would like to get started with.",
    },
    {
        id: "review",
        label: "Review",
        shortLabel: "Review",
        description: "Check your details before finishing this demonstration.",
    },
];

export const roleOptions = [
    { value: "founder", label: "Founder or business owner" },
    { value: "product", label: "Product manager" },
    { value: "design", label: "Designer" },
    { value: "engineering", label: "Engineer or developer" },
    { value: "operations", label: "Operations" },
    { value: "other", label: "Other" },
];

export const experienceOptions = [
    { value: "new", label: "I am just getting started" },
    { value: "some", label: "I have used tools like this before" },
    { value: "experienced", label: "I am experienced and exploring" },
];

export const goalOptions = [
    { value: "organize", label: "Organize projects", icon: "bi-kanban" },
    { value: "collaborate", label: "Work with my team", icon: "bi-people" },
    { value: "plan", label: "Plan upcoming work", icon: "bi-calendar2-check" },
    { value: "learn", label: "Explore the workspace", icon: "bi-compass" },
];

export const initialFormValues = {
    fullName: "",
    email: "",
    role: "",
    organization: "",
    experience: "",
    goals: [],
    productUpdates: false,
};

export const completionMessage = {
    title: "You’re all set to explore",
    description:
        "You have completed the sample onboarding flow. This demo did not create an account or send your information anywhere.",
};
