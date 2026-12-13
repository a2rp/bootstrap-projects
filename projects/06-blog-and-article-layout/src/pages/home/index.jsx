import React from "react";
import styles from "./styles.module.css";

const Home = () => (
    <section className={styles.home} id="home" aria-labelledby="home-title">
        <div className={`container ${styles.content}`}>
            <p className={styles.eyebrow}>A journal for curious minds</p>
            <h1 id="home-title">Ideas with room to breathe.</h1>
            <p>Thoughtful stories on design, technology, and the work of making things well.</p>
        </div>
    </section>
);

export default Home;
