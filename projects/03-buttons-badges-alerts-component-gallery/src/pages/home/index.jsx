import styles from "./styles.module.css";

const Home = () => (
    <section className={styles.home} id="home" aria-labelledby="home-title">
        <p className={styles.eyebrow}>A practical component collection</p>
        <h1 id="home-title">Component Gallery</h1>
        <p>Explore buttons, badges, and alerts you can reuse in everyday interfaces.</p>
        <a className={styles.action} href="#about">Learn about this gallery</a>
    </section>
);

export default Home;
