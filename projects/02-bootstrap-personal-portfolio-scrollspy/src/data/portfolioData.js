export const portfolioData = {
    profile: {
        name: "Ashish Ranjan",
        initials: "AR",
        role: "Full-stack Developer",
        introduction: "I build practical web experiences and learn by shipping projects.",
        summary: "A space for my work, skills, experience, and ideas.",
        image: "/profile.png",
        website: "https://www.ashishranjan.net",
        github: "https://github.com/a2rp",
    },
    navigation: [
        { id: "home", label: "Home" },
        { id: "about", label: "About" },
        { id: "skills", label: "Skills" },
        { id: "projects", label: "Projects" },
        { id: "experience", label: "Experience" },
        { id: "contact", label: "Contact" },
    ],
    sections: [
        {
            id: "about",
            number: "01",
            eyebrow: "A little introduction",
            title: "About me",
            description: "A short introduction and the kind of work I enjoy doing.",
        },
        {
            id: "skills",
            number: "02",
            eyebrow: "What I work with",
            title: "Skills",
            description: "The tools and technologies I use to bring ideas to life.",
        },
        {
            id: "projects",
            number: "03",
            eyebrow: "Selected work",
            title: "Projects",
            description: "A selection of projects, experiments, and things I have built.",
        },
        {
            id: "experience",
            number: "04",
            eyebrow: "My journey so far",
            title: "Experience",
            description: "A brief timeline of experience, learning, and milestones.",
        },
        {
            id: "contact",
            number: "05",
            eyebrow: "Have a project in mind?",
            title: "Let's connect",
            description: "Get in touch to discuss an idea or say hello.",
        },
    ],
    skills: [
        {
            category: "Frontend",
            items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Vite"],
        },
        {
            category: "UI and styling",
            items: ["Bootstrap", "CSS Modules", "Responsive Design", "Accessibility"],
        },
        {
            category: "Backend and data",
            items: ["Node.js", "Fastify", "PostgreSQL", "Raw SQL"],
        },
        {
            category: "Tools and quality",
            items: ["Git", "GitHub", "Vitest", "ESLint", "Prettier"],
        },
    ],
    projects: [
        {
            title: "TypeScript React Vite Fastify PostgreSQL CRM Demo",
            description:
                "A small full-stack contacts app demonstrating a React and TypeScript frontend, Fastify API, and PostgreSQL database.",
            technologies: ["React", "TypeScript", "Fastify", "PostgreSQL"],
            href: "https://github.com/a2rp/demo-apps/tree/main/projects/ts-react-vite-fastify-postgres-crm-demo",
            kind: "Full-stack demo",
        },
        {
            title: "Bootstrap Learning Lab",
            description:
                "A collection of small projects for learning Bootstrap layouts, components, and responsive design.",
            technologies: ["HTML", "CSS", "Bootstrap"],
            href: "https://github.com/a2rp/bootstrap-projects/tree/main/projects/00-bootstrap-learning-lab",
            kind: "Frontend learning project",
        },
    ],
    experience: [
        {
            role: "Independent project development",
            organization: "Personal projects",
            period: "Ongoing",
            description:
                "Building practical frontend and full-stack demos to explore web technologies and develop end-to-end skills.",
        },
    ],
};
