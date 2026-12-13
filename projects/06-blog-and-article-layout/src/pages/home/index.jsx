import React from "react";
import { FiArrowUpRight, FiClock } from "react-icons/fi";
import { featuredStory } from "../../data/articles";
import styles from "./styles.module.css";

const Home = ({ onRead }) => (
    <section className={styles.home} id="home" aria-labelledby="home-title">
        <div className={`container ${styles.content}`}>
            <div className={styles.issueLine}>
                <span>Vol. 06 <i aria-hidden="true" /> December 2026</span>
                <span>Independent journal / Bengaluru</span>
            </div>
            <div className={`row align-items-center g-5 ${styles.featureGrid}`}>
                <div className="col-lg-7">
                    <div className={styles.featureCopy}>
                        <p className={styles.eyebrow}>Featured essay <span>/</span> {featuredStory.category}</p>
                        <h1 id="home-title">The quiet power of a <em>good question.</em></h1>
                        <p className={styles.summary}>{featuredStory.excerpt}</p>
                        <div className={styles.byline}>
                            <span>Words by <strong>{featuredStory.author}</strong></span>
                            <span><FiClock aria-hidden="true" /> {featuredStory.readTime}</span>
                        </div>
                        <button className={styles.readLink} type="button" onClick={() => onRead(featuredStory)}>Read the story <FiArrowUpRight aria-hidden="true" /></button>
                    </div>
                </div>
                <div className="col-lg-5">
                    <div className={styles.coverArt} role="img" aria-label="Abstract editorial artwork: a question mark inside layered circles">
                        <span className={styles.coverLabel}>A field note on attention</span>
                        <span className={styles.coverNumber}>06</span>
                        <span className={styles.coverQuestion}>?</span>
                        <span className={styles.coverFoot}>THE MARGIN / IDEAS</span>
                    </div>
                </div>
            </div>
            <div className={styles.contentNote}>
                <span>Ideas / Culture / Craft</span>
                <span>Read slowly. Carry something with you.</span>
            </div>
        </div>
    </section>
);

export default Home;
