import styles from "./App.styles.module.css";
import { useState } from "react";
import { useLocation } from "react-router-dom";
import AppRoutes from "./AppRoutes.jsx";
import SkipLink from "./components/skipLink/index.jsx";
import Sidebar from "./components/sidebar/index.jsx";
import Topbar from "./components/topbar/index.jsx";
import { siteData } from "./data/siteData.js";
import { useTheme } from "./hooks/useTheme.js";

export default function App() {
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);
    const { theme, setTheme } = useTheme();
    const currentPage = siteData.navigation.find((item) => item.to === location.pathname);
    const pageTitle = currentPage?.label ?? "Not found";

    return (
        <div className="d-flex vh-100 overflow-hidden bg-body" data-bs-theme={theme}>
            <SkipLink />
            <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
            <div
                className={`${styles.workspaceMain} flex-grow-1 d-flex flex-column overflow-hidden`}
            >
                <Topbar
                    title={pageTitle}
                    theme={theme}
                    onThemeChange={setTheme}
                    onMenuOpen={() => setMenuOpen(true)}
                />
                <main id="main-content" className="flex-grow-1 overflow-auto" tabIndex="-1">
                    <AppRoutes theme={theme} onThemeChange={setTheme} />
                    <footer className="border-top mx-3 mx-xl-5 py-4 d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2 small text-body-secondary">
                        <span>
                            © {new Date().getFullYear()} {siteData.name}. {siteData.footerText}
                        </span>
                        <span>
                            Built by{" "}
                            <a
                                className="fw-semibold"
                                href={siteData.profileUrl}
                                target="_blank"
                                rel="noreferrer"
                            >
                                Ashish Ranjan
                            </a>
                        </span>
                    </footer>
                </main>
            </div>
        </div>
    );
}
