import { OverlayScrollbarsComponent } from "overlayscrollbars-react";
import { useCallback, useRef, useState } from "react";
import AppRoutes from "./AppRoutes";
import Footer from "./components/footer";
import GoToTop from "./components/goToTop";
import Header from "./components/header";
import styles from "./App.module.css";

const App = () => {
    const scrollbarsRef = useRef(null);
    const [showGoToTop, setShowGoToTop] = useState(false);

    const handleScroll = useCallback((instance) => {
        setShowGoToTop(instance.elements().viewport.scrollTop > 240);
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
            <GoToTop isVisible={showGoToTop} onClick={handleGoToTop} />
        </OverlayScrollbarsComponent>
    );
};

export default App;
