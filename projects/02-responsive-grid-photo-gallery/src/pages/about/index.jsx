import { LuArrowDownRight } from "react-icons/lu";
import styles from "./styles.module.css";

const About = () => {
    return (
        <section className={styles.section} id="about" aria-labelledby="about-title">
            <div className={styles.content}>
                <div className={styles.layout}>
                    <div>
                        <p className={styles.eyebrow}>About the archive</p>
                        <h2 id="about-title">A collection for a slower scroll.</h2>
                    </div>
                    <div className={styles.description}>
                        <p>
                            Visual Archive is a little space for photographs that reward
                            a second look. Landscapes, architecture, and everyday details
                            sit together in a flexible grid that gives each image room.
                        </p>
                        <p>
                            Choose a category to narrow the collection. Open any photo
                            for a larger view, then browse with the arrow keys or the
                            on-screen controls. Press Escape to close the viewer.
                        </p>
                        <dl className={styles.facts}>
                            <div><dt>Photos</dt><dd>08</dd></div>
                            <div><dt>Collections</dt><dd>03</dd></div>
                            <div><dt>Pages</dt><dd>01</dd></div>
                        </dl>
                        <a className={styles.galleryLink} href="#gallery">
                            Explore the collection
                            <LuArrowDownRight aria-hidden="true" />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
