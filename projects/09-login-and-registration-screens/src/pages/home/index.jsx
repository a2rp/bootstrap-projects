import React from "react";
import styles from "./styles.module.css";

const Home = () => (
  <section className={styles.section} id="home" aria-labelledby="home-title">
    <div className={styles.content}>
      <h1 id="home-title">Your next session starts here.</h1>
      <p>Sign in or create an account to explore the Luma Access demo.</p>
    </div>
  </section>
);

export default Home;
