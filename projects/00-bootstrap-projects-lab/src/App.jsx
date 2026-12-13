import AppRoutes from "./AppRoutes";
import Footer from "./components/footer";
import Header from "./components/header";

const App = () => {
    return (
        <>
            <Header />
            <main>
                <AppRoutes />
            </main>
            <Footer />
        </>
    );
};

export default App;
