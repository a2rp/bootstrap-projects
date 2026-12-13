import Header from "./components/header/index.jsx";
import Footer from "./components/footer/index.jsx";
import GoToTop from "./components/go-to-top/index.jsx";
import About from "./pages/about/index.jsx";
import Home from "./pages/home/index.jsx";
import Buttons from "./pages/buttons/index.jsx";
import Badges from "./pages/badges/index.jsx";
import Alerts from "./pages/alerts/index.jsx";
import "./App.styled.css";

const App = () => {
    return (
        <div className="app">
            <Header />
            <main className="app__main">
                <Home />
                <Buttons />
                <Badges />
                <Alerts />
                <About />
            </main>
            <Footer />
            <GoToTop />
        </div>
    );
};

export default App;
