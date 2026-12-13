import React from "react";
import styles from "./styles.module.css";

const Home = () => (
  <main id="home" className={styles.home} aria-labelledby="page-title">
    <div className={styles.content}>
      <p className={styles.eyebrow}>Workspace / Records</p>
      <h1 id="page-title">Searchable records</h1>
      <p>Explore a responsive data table with useful controls.</p>
    </div>
  </main>
);

export default Home;
