import styles from "./styles.module.css";

const Home = () => {
    return (
        <section className={styles.section} id="home" aria-labelledby="home-title">
            <div className={styles.content}>
                <p className={styles.eyebrow}>A small visual archive</p>
                <h1 id="home-title">Responsive Grid Photo Gallery</h1>
                <p>Thoughtful images, arranged for every screen.</p>
            </div>
        </section>
    );
};

export default Home;
