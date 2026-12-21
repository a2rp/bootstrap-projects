import { useEffect, useMemo, useRef, useState } from "react";
import {
    FiBookOpen,
    FiCompass,
    FiFileText,
    FiGrid,
    FiLifeBuoy,
    FiLayers,
    FiSearch,
    FiSliders,
    FiTool,
    FiEdit3,
    FiMenu,
    FiChevronDown,
    FiX,
    FiGithub,
    FiFolder,
    FiLinkedin,
    FiFacebook,
    FiYoutube,
    FiCodepen,
    FiGlobe,
    FiMail,
    FiHeart,
} from "react-icons/fi";
import { SiBuymeacoffee, SiPatreon } from "react-icons/si";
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

const profileLinks = [
    { label: "Portfolio", href: "https://www.ashishranjan.net/", icon: FiGlobe },
    { label: "GitHub", href: "https://github.com/a2rp", icon: FiGithub },
    {
        label: "Public repositories",
        href: "https://github.com/a2rp?tab=repositories",
        icon: FiFolder,
    },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aashishranjan", icon: FiLinkedin },
    { label: "Facebook", href: "https://www.facebook.com/theash.ashish/", icon: FiFacebook },
    { label: "YouTube", href: "https://www.youtube.com/@ashishranjan-ashz", icon: FiYoutube },
    { label: "CodePen", href: "https://codepen.io/ash1198", icon: FiCodepen },
    { label: "Email", href: "mailto:ash.ranjan09@gmail.com", icon: FiMail },
    { label: "Support page", href: "https://a2rp-donation-page.netlify.app/", icon: FiHeart },
    { label: "Buy Me a Coffee", href: "https://buymeacoffee.com/a2rp", icon: SiBuymeacoffee },
    { label: "Patreon", href: "https://www.patreon.com/a2rp", icon: SiPatreon },
];

const menuSections = bootstrapSections.map((section) => ({
    ...section,
    icon: sectionIcons[section.icon],
    items: section.items.map((item) => ({
        ...item,
        description: item.to.slice(1),
        icon: sectionIcons[section.icon],
    })),
}));

const MenuLink = ({ item, isMenuOpen, onClick }) => {
    const Icon = item.icon;
    const className = ({ isActive = false } = {}) =>
        `${styles.link} ${isActive ? styles.active : ""}`;

    const content = (
        <span className={styles.linkText}>
            <span className={styles.linkTitle}>
                <Icon aria-hidden="true" />
                <strong>{item.label}</strong>
            </span>
            <small>{item.description}</small>
        </span>
    );

    return (
        <NavLink
            className={className}
            onClick={onClick}
            tabIndex={isMenuOpen ? 0 : -1}
            to={item.to}
        >
            {content}
        </NavLink>
    );
};

const Header = () => {
    const [openPath, setOpenPath] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [expandedSections, setExpandedSections] = useState(() => new Set());
    const menuContentRef = useRef(null);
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
        if (!isMenuOpen || !menuContentRef.current) {
            return;
        }

        const menuContent = menuContentRef.current;
        const activeLink = Array.from(menuContent.querySelectorAll("a[href]")).find(
            (link) => new URL(link.href).pathname === pathname,
        );

        if (!activeLink) {
            return;
        }

        const itemTop =
            activeLink.getBoundingClientRect().top -
            menuContent.getBoundingClientRect().top +
            menuContent.scrollTop;
        const centeredTop = itemTop - (menuContent.clientHeight - activeLink.offsetHeight) / 2;
        const maxScrollTop = menuContent.scrollHeight - menuContent.clientHeight;

        menuContent.scrollTo({
            top: Math.max(0, Math.min(centeredTop, maxScrollTop)),
            behavior: "smooth",
        });
    }, [expandedSections, isMenuOpen, pathname]);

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
                <div className={styles.menuSearchRow}>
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

                <div className={styles.menuContent} ref={menuContentRef}>
                    {filteredSections.length > 0 ? (
                        filteredSections.map((section) => {
                            const SectionIcon = section.icon;
                            const isActiveSection =
                                section.to === pathname ||
                                section.items.some((item) => item.to === pathname);
                            const isExpanded =
                                isActiveSection ||
                                expandedSections.has(section.slug) ||
                                Boolean(searchTerm.trim());
                            const subtopicId = `subtopics-${section.slug}`;

                            return (
                                <section
                                    aria-label={section.title}
                                    className={styles.menuSection}
                                    key={section.title}
                                >
                                    <div className={styles.sectionHeading}>
                                        <NavLink
                                            className={`${styles.sectionLink} ${isActiveSection ? styles.active : ""}`}
                                            onClick={closeMenu}
                                            tabIndex={isMenuOpen ? 0 : -1}
                                            to={section.to}
                                        >
                                            <SectionIcon aria-hidden="true" />
                                            <span className={styles.sectionText}>
                                                <h2>{section.title}</h2>
                                                <small>{section.to.slice(1)}</small>
                                            </span>
                                        </NavLink>
                                        <button
                                            aria-controls={subtopicId}
                                            aria-expanded={isExpanded}
                                            aria-label={`${isExpanded ? "Collapse" : "Expand"} ${section.title.toLowerCase()} topics`}
                                            className={styles.sectionToggle}
                                            onClick={() => {
                                                const containsCurrentPage =
                                                    section.to === pathname ||
                                                    section.items.some(
                                                        (item) => item.to === pathname,
                                                    );

                                                setExpandedSections((current) => {
                                                    if (containsCurrentPage) {
                                                        return new Set(current).add(section.slug);
                                                    }

                                                    const next = new Set(current);
                                                    if (next.has(section.slug)) {
                                                        next.delete(section.slug);
                                                    } else {
                                                        next.add(section.slug);
                                                    }
                                                    return next;
                                                });
                                            }}
                                            tabIndex={isMenuOpen ? 0 : -1}
                                            type="button"
                                        >
                                            <FiChevronDown aria-hidden="true" />
                                        </button>
                                    </div>
                                    {isExpanded && (
                                        <div className={styles.subtopicList} id={subtopicId}>
                                            {section.items.map((item) => (
                                                <MenuLink
                                                    isMenuOpen={isMenuOpen}
                                                    item={item}
                                                    key={item.label}
                                                    onClick={closeMenu}
                                                />
                                            ))}
                                        </div>
                                    )}
                                </section>
                            );
                        })
                    ) : (
                        <p className={styles.emptySearch}>No matching links found.</p>
                    )}
                </div>

                <nav aria-label="Profile and support links" className={styles.profileLinks}>
                    {profileLinks.map(({ href, icon: Icon, label }) => (
                        <a
                            aria-label={label}
                            className={styles.profileLink}
                            data-tooltip={label}
                            href={href}
                            key={label}
                            rel="noreferrer"
                            tabIndex={isMenuOpen ? 0 : -1}
                            target={href.startsWith("mailto:") ? undefined : "_blank"}
                            title={label}
                        >
                            <Icon aria-hidden="true" />
                        </a>
                    ))}
                </nav>
            </nav>
        </header>
    );
};

export default Header;
