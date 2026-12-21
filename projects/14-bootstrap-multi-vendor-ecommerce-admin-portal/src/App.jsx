import { useState } from "react";
import { useLocation } from "react-router-dom";
import AppRoutes from "./AppRoutes.jsx";
import Sidebar from "./components/sidebar/index.jsx";
import ScrollToTop from "./components/scrollToTop/index.jsx";
import styles from "./App.styles.module.css";
import Topbar from "./components/topbar/index.jsx";
import { siteData } from "./data/siteData.js";
import { useOrders } from "./hooks/useOrders.js";

const currentYear = new Date().getFullYear();

export default function App() {
    const location = useLocation();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { orders, updateOrderStatus, updateManyOrderStatuses } = useOrders();
    const currentPage = [...siteData.navigation, ...siteData.supportLinks].find(
        (item) => item.to === location.pathname,
    );
    const title = currentPage?.label || "Marketplace workspace";

    return (
        <div className={`${styles.adminShell} overflow-hidden`}>
            <ScrollToTop />
            <a
                className="visually-hidden-focusable position-absolute top-0 start-0 z-3 bg-white text-primary p-2"
                href="#main-content"
            >
                Skip to content
            </a>
            <Sidebar open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
            <div className={styles.main}>
                <Topbar title={title} onMenuOpen={() => setMobileMenuOpen(true)} />
                <main id="main-content" className={styles.content} tabIndex="-1">
                    <AppRoutes
                        orders={orders}
                        updateOrderStatus={updateOrderStatus}
                        updateManyOrderStatuses={updateManyOrderStatuses}
                    />
                    <footer className="mx-3 mx-xl-4 py-4 border-top d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2 small text-body-secondary">
                        <span>
                            © {currentYear} {siteData.name}. {siteData.footerText}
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
