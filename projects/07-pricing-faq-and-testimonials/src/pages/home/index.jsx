import React from "react";
import styles from "./styles.module.css";

const Home = () => (
    <section id="pricing" className={styles.home} aria-labelledby="home-title">
        <p className={styles.eyebrow}>Simple plans for growing teams</p>
        <h1 id="home-title">Choose a plan that works for you.</h1>
        <p className={styles.intro}>Clear options, thoughtful support, and room to grow.</p>
    </section>
);

export default Home;
