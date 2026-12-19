const portfolioData = {
    profile: {
        name: "Ashish Ranjan",
        role: "MERN Full Stack Developer",
        introduction:
            "I build scalable, responsive web applications, bringing ideas to life across the frontend and backend.",
        location: "Bengaluru, Karnataka, India",
        image: "/profile.png",
        website: "https://www.ashishranjan.net",
        github: "https://github.com/a2rp",
        linkedin: "https://www.linkedin.com/in/aashishranjan",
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
        {
            category: "MERN stack",
            items: ["MongoDB", "Express.js", "React", "Node.js"],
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
            repository:
                "https://github.com/a2rp/demo-apps/tree/main/projects/ts-react-vite-fastify-postgres-crm-demo",
        },
    ],
    experience: [],
    education: [
        {
            title: "Bachelor of Computer Applications and Master of Computer Applications",
            organization: "Birla Institute of Technology, Mesra",
            period: "2010 - 2013",
            description: "Activities and societies: Coding, Networking, Sports",
        },
    ],
};

export default portfolioData;
