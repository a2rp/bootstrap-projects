import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Footer from "./components/footer/index.jsx";
import Navigation from "./components/navigation/index.jsx";
import AppRoutes from "./AppRoutes.jsx";

const App = () => {
    const location = useLocation();

    useEffect(() => {
        if (!location.hash) window.scrollTo(0, 0);
    }, [location.pathname, location.hash]);

    return (
        <div className="min-vh-100 d-flex flex-column">
            <Navigation />
            <div className="flex-grow-1">
                <AppRoutes />
            </div>
            <Footer />
        </div>
    );
};

export default App;
