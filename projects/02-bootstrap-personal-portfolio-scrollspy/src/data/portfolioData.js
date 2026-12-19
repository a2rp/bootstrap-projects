const portfolioData = {
    profile: {
        name: "Ashish Ranjan",
        role: "Frontend Developer",
        introduction:
            "I build responsive web experiences with a focus on clear interfaces and practical details.",
        image: "/profile.png",
        website: "https://www.ashishranjan.net",
        github: "https://github.com/a2rp",
        email: "",
    },
    navigation: [
        { id: "home", label: "Home" },
        { id: "about", label: "About" },
        { id: "skills", label: "Skills" },
        { id: "projects", label: "Projects" },
        { id: "experience", label: "Experience" },
        { id: "contact", label: "Contact" },
    ],
    skills: [
        {
            category: "Frontend",
            items: ["HTML", "CSS", "JavaScript", "React", "Bootstrap"],
        },
        {
            category: "Development tools",
            items: ["Vite", "npm", "Git", "GitHub"],
        },
    ],
    projects: [
        {
            name: "Bootstrap Personal Portfolio",
            description:
                "A single-page portfolio built to practice Bootstrap components, responsive utilities, and Scrollspy navigation.",
            technologies: ["React", "Vite", "Bootstrap", "Bootstrap Icons"],
            repository:
                "https://github.com/a2rp/bootstrap-projects/tree/main/projects/02-bootstrap-personal-portfolio-scrollspy",
        },
        {
            name: "CRM Contacts Demo",
            description:
                "A small full-stack contacts app demonstrating a React interface connected to a Fastify API and PostgreSQL.",
            technologies: ["React", "TypeScript", "Fastify", "PostgreSQL"],
            repository: "https://github.com/a2rp/full-stack-apps",
        },
    ],
    experience: [],
    education: [],
};

export default portfolioData;
