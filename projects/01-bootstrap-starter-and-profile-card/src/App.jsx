import "./App.styled.css";

const App = () => {
    return (
        <div className="app-shell">
            <header className="site-header">
                <a className="site-brand" href="#home">
                    React Starter
                </a>

                <nav className="site-nav" aria-label="Main navigation">
                    <a href="#home">Home</a>
                    <a href="#about">About</a>
                </nav>
            </header>

            <main className="site-main" id="home">
                <section className="intro-section" aria-labelledby="page-title">
                    <p className="eyebrow">Your project starts here</p>
                    <h1 id="page-title">A clean place to build your next idea.</h1>
                    <p className="intro-copy">
                        Replace this starter content with the pages and features your
                        project needs.
                    </p>
                    <a className="primary-link" href="#about">
                        Explore the starter
                    </a>
                </section>

                <section className="about-section" id="about" aria-labelledby="about-title">
                    <h2 id="about-title">Make it yours</h2>
                    <p>
                        Add components, styles, and functionality as your idea takes shape.
                    </p>
                </section>
            </main>

            <footer className="site-footer">
                <p>React Starter</p>
                <p>Built with React and Vite.</p>
            </footer>
        </div>
    );
};

export default App;
