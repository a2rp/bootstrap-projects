import Footer from "./components/footer";
import GoToTop from "./components/go-to-top";
import Header from "./components/header";
import About from "./pages/about";
import Home from "./pages/home";
import "./App.styled.css";

const App = () => {
    return (
        <div className="app-shell">
            <Header />
            <main className="site-main">
                <Home />
                <About />
            </main>
            <Footer />
            <GoToTop />
        </div>
    );
};

export default App;
