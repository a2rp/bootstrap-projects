const portfolioData = {
    profile: {
        name: "Ashish Ranjan",
        role: "MERN Full Stack Developer",
        introduction:
            "I build responsive web applications across the frontend and backend, turning practical ideas into useful digital products.",
        about:
            "My work spans user interfaces, REST APIs, and data-driven applications. I enjoy learning by building, refining the details, and making each project clear and easy to use.",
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
        { id: "experience", label: "Background" },
        { id: "contact", label: "Contact" },
    ],
    skills: [
        {
            category: "Frontend",
            description: "Building responsive, clear interfaces for web applications.",
            items: ["HTML", "CSS", "JavaScript", "React", "Bootstrap", "Bootstrap Icons"],
        },
        {
            category: "Backend and APIs",
            description: "Connecting application features through server-side logic and REST APIs.",
            items: ["Node.js", "Express.js", "Fastify", "REST APIs"],
        },
        {
            category: "Databases",
            description: "Working with relational and document data in application projects.",
            items: ["MongoDB", "PostgreSQL", "SQL", "Oracle Database", "Apache Derby"],
        },
        {
            category: "Tools and workflow",
            description: "Tools used to develop, run, and manage the projects in this portfolio.",
            items: ["TypeScript", "Vite", "npm", "Git", "GitHub"],
        },
    ],
    projects: [
        {
            name: "Bootstrap Personal Portfolio",
            description:
                "A responsive single-page portfolio using Bootstrap components, utility classes, accessible navigation, and Scrollspy to track the active section.",
            period: "Current portfolio project",
            technologies: ["React", "Vite", "Bootstrap", "Bootstrap Icons"],
            repository:
                "https://github.com/a2rp/bootstrap-projects/tree/main/projects/02-bootstrap-personal-portfolio-scrollspy",
        },
        {
            name: "CRM Contacts Demo",
            description:
                "A full-stack contacts app with a React and TypeScript interface, Fastify REST API, and PostgreSQL storage. It demonstrates contact management, validation, and pagination.",
            period: "Current learning project",
            technologies: ["React", "TypeScript", "Fastify", "PostgreSQL"],
            repository:
                "https://github.com/a2rp/demo-apps/tree/main/projects/ts-react-vite-fastify-postgres-crm-demo",
        },
        {
            name: "Prativishwa Desktop Application",
            description:
                "An all-in-one desktop application built with Java and Apache Derby.",
            period: "Jan 2014 - Jan 2015",
            technologies: ["Java", "Apache Derby"],
        },
        {
            name: "Spare Parts Web Portal",
            description:
                "A user-friendly web portal project for Tata Hispano Motors Carrocera (THMC), Spain.",
            period: "Jan 2013 - May 2013",
            technologies: [],
        },
        {
            name: "Unique Identification System",
            description:
                "A Java desktop application using Oracle Database to register users and assign each a unique identification number.",
            period: "Aug 2011 - Dec 2011",
            technologies: ["Java", "Oracle Database"],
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
    certifications: [
        {
            name: "Core Java Certified",
            organization: "Uttara InfoSolutions Pvt. Ltd",
            period: "Jan 2014",
        },
    ],
    languages: [
        { name: "English", proficiency: "Professional working proficiency" },
        { name: "Hindi", proficiency: "Full professional proficiency" },
        { name: "Maithili", proficiency: "Native or bilingual proficiency" },
    ],
};

export default portfolioData;
