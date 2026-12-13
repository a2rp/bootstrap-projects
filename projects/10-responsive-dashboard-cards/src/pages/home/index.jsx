import React from "react";
import styles from "./styles.module.css";

const Home = () => (
  <section id="home" className={styles.home} aria-labelledby="home-title">
    <div className={styles.content}>
      <p>Dashboard overview</p>
      <h1 id="home-title">Your workspace at a glance</h1>
    </div>
  </section>
);

export default Home;
