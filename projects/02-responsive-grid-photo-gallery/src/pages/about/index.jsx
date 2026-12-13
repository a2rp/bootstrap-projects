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
                            Visual Archive is a small collection of landscapes,
                            architecture, and everyday details. The grid gives every
                            image room to stand out while adapting to the screen you use.
                        </p>
                        <p>
                            Choose a category to narrow the collection. Select a photo to
                            open it larger, then use the arrow keys or the on-screen
                            controls to browse. Press Escape to close the viewer.
                        </p>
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
