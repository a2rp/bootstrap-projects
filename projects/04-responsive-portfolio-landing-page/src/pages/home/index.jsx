import React from "react";
import styles from "./styles.module.css";

const Home = () => (
    <section className={styles.home} id="home" aria-labelledby="home-title">
        <div className={`container ${styles.content}`}>
            <p className={styles.eyebrow}>Single-page portfolio</p>
            <h1 id="home-title">Home section</h1>
        </div>
    </section>
);

export default Home;
