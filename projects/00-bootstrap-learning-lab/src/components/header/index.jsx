import { useEffect, useMemo, useState } from "react";
import {
    FiArrowUpRight,
    FiBookOpen,
    FiCoffee,
    FiCodepen,
    FiCompass,
    FiFacebook,
    FiFileText,
    FiGitBranch,
    FiGithub,
    FiGlobe,
    FiGrid,
    FiLifeBuoy,
    FiLayers,
    FiLinkedin,
    FiMail,
    FiMessageCircle,
    FiSearch,
    FiSliders,
    FiTool,
    FiYoutube,
    FiEdit3,
    FiMenu,
    FiX,
} from "react-icons/fi";
import { NavLink, useLocation } from "react-router-dom";
import { bootstrapSections } from "../../data/bootstrapSections";
import styles from "./styles.module.css";

const sectionIcons = {
    start: FiCompass,
    layout: FiGrid,
    content: FiFileText,
    forms: FiEdit3,
    components: FiLayers,
    helpers: FiLifeBuoy,
    utilities: FiTool,
    customize: FiSliders,
    examples: FiBookOpen,
};

const menuSections = [
    ...bootstrapSections.map((section) => ({
        title: section.title,
        items: section.items.map((item) => ({
            ...item,
            icon: sectionIcons[section.icon],
        })),
    })),
    {
        title: "PROJECT",
        items: [
            {
                label: "Repository",
                description: "github.com/a2rp/bootstrap-projects",
                icon: FiGithub,
                url: "https://github.com/a2rp/bootstrap-projects",
            },
        ],
    },
    {
        title: "PROFILE",
        items: [
            {
                label: "Portfolio",
                description: "ashishranjan.net",
                icon: FiGlobe,
                url: "https://www.ashishranjan.net/",
            },
            {
                label: "GitHub",
                description: "github.com/a2rp",
                icon: FiGithub,
                url: "https://github.com/a2rp",
            },
            {
                label: "Public repositories",
                description: "github.com/a2rp?tab=repositories",
                icon: FiGitBranch,
                url: "https://github.com/a2rp?tab=repositories",
            },
            {
                label: "LinkedIn",
                description: "linkedin.com/in/aashishranjan",
                icon: FiLinkedin,
                url: "https://www.linkedin.com/in/aashishranjan",
            },
            {
                label: "Facebook",
                description: "facebook.com/theash.ashish",
                icon: FiFacebook,
                url: "https://www.facebook.com/theash.ashish/",
            },
            {
                label: "YouTube",
                description: "youtube.com/@ashishranjan-ashz",
                icon: FiYoutube,
                url: "https://www.youtube.com/@ashishranjan-ashz",
            },
            {
                label: "CodePen",
                description: "codepen.io/ash1198",
                icon: FiCodepen,
                url: "https://codepen.io/ash1198",
            },
            {
                label: "Email",
                description: "ash.ranjan09@gmail.com",
                icon: FiMail,
                url: "mailto:ash.ranjan09@gmail.com",
            },
        ],
    },
    {
        title: "SUPPORT",
        items: [
            {
                label: "Support page",
                description: "a2rp-donation-page.netlify.app",
                icon: FiLifeBuoy,
                url: "https://a2rp-donation-page.netlify.app/",
            },
            {
                label: "Buy Me a Coffee",
                description: "buymeacoffee.com/a2rp",
                icon: FiCoffee,
                url: "https://buymeacoffee.com/a2rp",
            },
            {
                label: "Patreon",
                description: "patreon.com/a2rp",
                icon: FiMessageCircle,
                url: "https://www.patreon.com/a2rp",
            },
        ],
    },
];

const MenuLink = ({ item, isMenuOpen, onClick }) => {
    const Icon = item.icon;
    const className = ({ isActive = false } = {}) =>
        `${styles.link} ${isActive ? styles.active : ""}`;

    const content = (
        <>
            <span className={styles.linkText}>
                <span className={styles.linkTitle}>
                    <Icon aria-hidden="true" />
                    <strong>{item.label}</strong>
                </span>
                <small>{item.description}</small>
            </span>
            {item.url && <FiArrowUpRight aria-hidden="true" />}
        </>
    );

    if (item.to) {
        return (
            <NavLink
                className={className}
                end
                onClick={onClick}
                tabIndex={isMenuOpen ? 0 : -1}
                to={item.to}
            >
                {content}
            </NavLink>
        );
    }

    return (
        <a
            className={className()}
            href={item.url}
            onClick={onClick}
            rel={item.url.startsWith("mailto:") ? undefined : "noreferrer"}
            tabIndex={isMenuOpen ? 0 : -1}
            target={item.url.startsWith("mailto:") ? undefined : "_blank"}
        >
            {content}
        </a>
    );
};

const Header = () => {
    const [openPath, setOpenPath] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const { pathname } = useLocation();
    const isMenuOpen = openPath === pathname;
    const filteredSections = useMemo(() => {
        const normalizedTerm = searchTerm.trim().toLowerCase();

        return menuSections
            .map((section) => ({
                ...section,
                items: section.items.filter((item) =>
                    `${section.title} ${item.label} ${item.description} ${item.url || item.to}`
                        .toLowerCase()
                        .includes(normalizedTerm),
                ),
            }))
            .filter((section) => section.items.length > 0);
    }, [searchTerm]);

    useEffect(() => {
        if (!isMenuOpen) {
            return undefined;
        }

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setOpenPath(null);
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [isMenuOpen]);

    const closeMenu = () => {
        setOpenPath(null);
        setSearchTerm("");
    };

    return (
        <header className={styles.header} id="top">
            <div className={styles.inner}>
                <NavLink className={styles.brand} to="/" aria-label="Bootstrap Learning Lab home">
                    <img src="/logo.png" width="65" height="46" alt="" />
                    <span>
                        Bootstrap Learning
                        <strong>Lab</strong>
                    </span>
                </NavLink>

                <button
                    aria-controls="site-menu"
                    aria-expanded={isMenuOpen}
                    aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                    className={styles.menuButton}
                    onClick={() => setOpenPath(isMenuOpen ? null : pathname)}
                    type="button"
                >
                    {isMenuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
                </button>
            </div>

            <button
                aria-hidden={!isMenuOpen}
                aria-label="Close navigation menu"
                className={`${styles.backdrop} ${isMenuOpen ? styles.backdropOpen : ""}`}
                onClick={closeMenu}
                tabIndex={isMenuOpen ? 0 : -1}
                type="button"
            />

            <nav
                aria-hidden={!isMenuOpen}
                aria-label="Main navigation"
                className={`${styles.menu} ${isMenuOpen ? styles.menuOpen : ""}`}
                id="site-menu"
            >
                <div className={styles.menuHeader}>
                    <span>Menu</span>
                    <button
                        aria-label="Close navigation menu"
                        className={styles.closeButton}
                        onClick={closeMenu}
                        tabIndex={isMenuOpen ? 0 : -1}
                        type="button"
                    >
                        <FiX aria-hidden="true" />
                    </button>
                </div>

                <label className={styles.menuSearch}>
                    <FiSearch aria-hidden="true" />
                    <input
                        aria-label="Search menu links"
                        onChange={(event) => setSearchTerm(event.target.value)}
                        placeholder="Search menu..."
                        tabIndex={isMenuOpen ? 0 : -1}
                        type="search"
                        value={searchTerm}
                    />
                </label>

                <div className={styles.menuContent}>
                    {filteredSections.length > 0 ? (
                        filteredSections.map((section) => (
                            <section aria-label={section.title} className={styles.menuSection} key={section.title}>
                                <h2>{section.title}</h2>
                                {section.items.map((item) => (
                                    <MenuLink
                                        isMenuOpen={isMenuOpen}
                                        item={item}
                                        key={item.label}
                                        onClick={closeMenu}
                                    />
                                ))}
                            </section>
                        ))
                    ) : (
                        <p className={styles.emptySearch}>No matching links found.</p>
                    )}
                </div>
            </nav>
        </header>
    );
};

export default Header;
