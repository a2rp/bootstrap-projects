import React from "react";
import styles from "./styles.module.css";

const Home = () => (
    <section className={styles.home} id="home" aria-labelledby="home-title">
        <div className="container">
            <h1 id="home-title">Home section</h1>
            <p>A project section will go here.</p>
        </div>
    </section>
);

export default Home;
