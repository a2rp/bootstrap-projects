import styles from "./styles.module.css";

const About = () => {
    return (
        <section className={styles.section} id="about" aria-labelledby="about-title">
            <div className={styles.content}>
                <p className={styles.eyebrow}>The idea</p>
                <h2 id="about-title">A collection made to explore.</h2>
            </div>
        </section>
    );
};

export default About;
