import React from "react";
import styles from "./styles.module.css";

const About = () => (
  <section id="about" className={styles.about} aria-labelledby="about-title">
    <div className={styles.content}>
      <p className={styles.eyebrow}>How this demo works</p>
      <h2 id="about-title">A small table with useful ways to explore records.</h2>
      <p className={styles.intro}>This project is for learners practicing Bootstrap layout and React state. Every row is sample data, so you can try the controls without a server or account.</p>
      <div className={styles.cards}>
        <article className={styles.card}>
          <span className={styles.number}>01</span>
          <h3>Search and filter</h3>
          <p>Type a project, person, team, or record ID. Choose a category or status to narrow the same list.</p>
        </article>
        <article className={styles.card}>
          <span className={styles.number}>02</span>
          <h3>Sort a column</h3>
          <p>Use the Name, Owner, or Updated heading to change the order. The arrow shows ascending or descending order.</p>
        </article>
        <article className={styles.card}>
          <span className={styles.number}>03</span>
          <h3>Move through pages</h3>
          <p>Set the number of visible rows, then use the previous and next controls to continue through the sample records.</p>
        </article>
      </div>
      <p className={styles.note}>The responsive table, form controls, status badges, and pagination use Bootstrap classes. CSS Modules add the project colors and detail.</p>
    </div>
  </section>
);

export default About;