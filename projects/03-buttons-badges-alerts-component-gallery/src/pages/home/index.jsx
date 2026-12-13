import styles from "./styles.module.css";
import { FiArrowDownRight, FiBell, FiCheck, FiMousePointer } from "react-icons/fi";

const Home = () => (
    <section className={styles.home} id="home" aria-labelledby="home-title">
        <div className={styles.copy}>
            <p className={styles.eyebrow}><span /> A practical component collection</p>
            <h1 id="home-title">Small components. <span>Clearer interfaces.</span></h1>
            <p>Explore friendly buttons, useful status badges, and clear alerts. See how each piece guides someone through a real product.</p>
            <div className={styles.actions}>
                <a className="btn btn-primary btn-lg" href="#buttons">Explore the components <FiArrowDownRight aria-hidden="true" /></a>
                <a className="btn btn-outline-dark btn-lg" href="#about">How to use them</a>
            </div>
            <ul className={styles.summary} aria-label="Topics in this gallery">
                <li><FiMousePointer aria-hidden="true" /> Buttons</li>
                <li><FiCheck aria-hidden="true" /> Badges</li>
                <li><FiBell aria-hidden="true" /> Alerts</li>
            </ul>
        </div>
        <div className={styles.preview} aria-label="Examples of the components in this gallery">
            <div className={styles.previewTop}><span>LIVE COMPONENTS</span><span>01 / 03</span></div>
            <div className={styles.previewButton}><span>Primary action</span><button className="btn btn-primary btn-sm" type="button">Save changes</button></div>
            <div className={styles.previewBadge}><span>Order status</span><span className="badge rounded-pill text-bg-success">Ready to ship</span></div>
            <div className={styles.previewAlert}><FiCheck aria-hidden="true" /><span>Your changes were saved.</span></div>
            <div className={styles.previewFoot}><span>React + Bootstrap</span><span>Accessible by default</span></div>
        </div>
    </section>
);

export default Home;
