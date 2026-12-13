import React from "react";
import styles from "./styles.module.css";

const About = () => (
  <section id="about" className={styles.about} aria-labelledby="about-title">
    <div className={styles.content}>
      <p className={styles.eyebrow}>About this project</p>
      <h2 id="about-title">A table that helps people find the next useful detail.</h2>
      <p className={styles.intro}>Index is a small operations registry built around a practical question: how can someone find one record quickly, understand its status, and move through a large list without losing their place?</p>
      <div className={styles.cards}>
        <article className={styles.card}>
          <span className={styles.number}>01</span>
          <h3>Search and narrow</h3>
          <p>Search checks names, owners, categories, IDs, and descriptions. Status chips and the category menu help narrow the results further.</p>
        </article>
        <article className={styles.card}>
          <span className={styles.number}>02</span>
          <h3>Sort and compare</h3>
          <p>Choose a sortable column to order records. The direction indicator and row count make the current view easier to understand.</p>
        </article>
        <article className={styles.card}>
          <span className={styles.number}>03</span>
          <h3>Keep your place</h3>
          <p>Select records, change the page size, move between pages, or export the records in the current view for another tool.</p>
        </article>
      </div>
      <p className={styles.note}>All records are sample data stored in the browser app. Searching and filtering change the visible list; they do not contact a server.</p>
    </div>
  </section>
);

export default About;
