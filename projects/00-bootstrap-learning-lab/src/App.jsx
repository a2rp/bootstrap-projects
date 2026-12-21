import { OverlayScrollbarsComponent } from "overlayscrollbars-react";
import { useCallback, useRef, useState } from "react";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import AppRoutes from "./AppRoutes";
import Footer from "./components/footer";
import GoToTop from "./components/goToTop";
import Header from "./components/header";
import styles from "./App.styles.module.css";

const App = () => {
    const scrollbarsRef = useRef(null);
    const [showGoToTop, setShowGoToTop] = useState(false);
    const [isFooterNear, setIsFooterNear] = useState(false);
    const { pathname } = useLocation();

    useEffect(() => {
        scrollbarsRef.current
            ?.osInstance()
            ?.elements()
            .viewport.scrollTo({ top: 0, behavior: "smooth" });
    }, [pathname]);

    const handleScroll = useCallback((instance) => {
        const viewport = instance.elements().viewport;
        const distanceFromBottom =
            viewport.scrollHeight - viewport.scrollTop - viewport.clientHeight;

        setShowGoToTop(viewport.scrollTop > 240);
        setIsFooterNear(distanceFromBottom <= 120);
    }, []);

    const handleGoToTop = useCallback(() => {
        scrollbarsRef.current
            ?.osInstance()
            ?.elements()
            .viewport.scrollTo({ top: 0, behavior: "smooth" });
    }, []);

    return (
        <OverlayScrollbarsComponent
            className={styles.scrollViewport}
            defer
            events={{ scroll: handleScroll }}
            options={{
                scrollbars: {
                    theme: "os-theme-light",
                    autoHide: "scroll",
                    autoHideSuspend: true,
                },
            }}
            ref={scrollbarsRef}
        >
            <Header />
            <main className={styles.main}>
                <AppRoutes />
            </main>
            <Footer />
            <GoToTop isFooterNear={isFooterNear} isVisible={showGoToTop} onClick={handleGoToTop} />
        </OverlayScrollbarsComponent>
    );
};

export default App;
