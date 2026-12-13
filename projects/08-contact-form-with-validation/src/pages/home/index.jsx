import React from "react";
import styles from "./styles.module.css";

const Home = () => (
  <section className={styles.section} id="home" aria-labelledby="home-title">
    <div id="contact">
      <p>Contact</p>
      <h1 id="home-title">Tell us what you are building.</h1>
    </div>
  </section>
);

export default Home;
