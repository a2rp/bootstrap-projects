import React from "react";
import styles from "./styles.module.css";

const About = () => (
  <section className={styles.section} id="about" aria-labelledby="about-title">
    <div className={styles.content}>
      <p className={styles.eyebrow}>A thoughtful sign-in experience</p>
      <h2 id="about-title">A small interface with real product details.</h2>
      <p className={styles.intro}>
        Luma Access is a frontend learning project about the moments around an
        account form: understanding what is needed, correcting mistakes, and
        receiving clear feedback after submitting.
      </p>
      <div className={styles.features}>
        <article>
          <span>01</span>
          <h3>Useful guidance</h3>
          <p>Labels, password hints, and focused validation help explain each field.</p>
        </article>
        <article>
          <span>02</span>
          <h3>Accessible controls</h3>
          <p>Keyboard-friendly tabs, visible focus, and announced form messages support different ways of using the page.</p>
        </article>
        <article>
          <span>03</span>
          <h3>Honest demo behavior</h3>
          <p>Submissions are simulated in the browser. No account is created and no personal data is sent or stored.</p>
        </article>
      </div>
      <p className={styles.note}>
        Practice interface only - never enter a real password or personal information.
      </p>
    </div>
  </section>
);

export default About;
