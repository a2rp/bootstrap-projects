import styles from "./styles.module.css";
import { FiBell, FiCheckCircle, FiMousePointer } from "react-icons/fi";

const About = () => (
    <section className={styles.about} id="about" aria-labelledby="about-title">
        <div className={styles.copy}>
            <p className={styles.eyebrow}>Small parts, clearer interfaces</p>
            <h2 id="about-title">A good component makes the next action obvious.</h2>
            <p>
                This gallery is a practical tour of three small interface tools. Buttons invite an
                action, badges add a compact label or status, and alerts explain an important
                message. Each example is visible in context so you can compare its look and purpose.
            </p>
        </div>
        <div className={styles.points}>
            <article>
                <FiMousePointer aria-hidden="true" />
                <h3>Buttons</h3>
                <p>Choose a visual priority, label the action clearly, and show disabled states.</p>
            </article>
            <article>
                <FiCheckCircle aria-hidden="true" />
                <h3>Badges</h3>
                <p>Show short statuses and counts without making people search for context.</p>
            </article>
            <article>
                <FiBell aria-hidden="true" />
                <h3>Alerts</h3>
                <p>Communicate success, information, warnings, and errors with readable text.</p>
            </article>
        </div>
    </section>
);

export default About;
