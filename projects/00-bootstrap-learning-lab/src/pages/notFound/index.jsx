import {
    FiArrowLeft,
    FiArrowRight,
    FiCompass,
    FiGrid,
    FiHome,
    FiLayers,
    FiTool,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const destinations = [
    {
        label: "Getting started",
        detail: "Start with the foundations",
        to: "/getting-started",
        icon: FiCompass,
    },
    { label: "Layout", detail: "Build responsive page structure", to: "/layout", icon: FiGrid },
    {
        label: "Components",
        detail: "Explore reusable interface pieces",
        to: "/components",
        icon: FiLayers,
    },
    {
        label: "Utilities",
        detail: "Find a class for a specific task",
        to: "/utilities",
        icon: FiTool,
    },
];

const NotFound = () => (
    <article className={styles.page}>
        <div className={styles.shell}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">
                    <FiHome aria-hidden="true" /> Home
                </NavLink>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Page not found</span>
            </nav>

            <section className={styles.errorPanel}>
                <div className={styles.errorCopy}>
                    <p className={styles.eyebrow}>
                        <FiCompass aria-hidden="true" /> WRONG TURN / 404
                    </p>
                    <h1>This page isn’t in the lesson map.</h1>
                    <p className={styles.description}>
                        The address may have changed, or the page may not exist. Choose a learning
                        section below and keep exploring Bootstrap.
                    </p>
                    <div className={styles.actions}>
                        <NavLink className={styles.homeAction} to="/">
                            <FiArrowLeft aria-hidden="true" /> Back to home
                        </NavLink>
                        <NavLink className={styles.startAction} to="/getting-started">
                            Start learning <FiArrowRight aria-hidden="true" />
                        </NavLink>
                    </div>
                </div>
                <div aria-hidden="true" className={styles.errorVisual}>
                    <span className={styles.errorCode}>404</span>
                    <span className={styles.orbit}></span>
                    <span className={styles.marker}>
                        <FiCompass />
                    </span>
                    <span className={styles.visualLabel}>ROUTE NOT FOUND</span>
                </div>
            </section>

            <section aria-labelledby="destinations-title" className={styles.destinations}>
                <div className={styles.sectionHeading}>
                    <div>
                        <p className={styles.sectionLabel}>FIND YOUR WAY</p>
                        <h2 id="destinations-title">Jump to a learning section.</h2>
                    </div>
                    <p>Pick a starting point and open a lesson from the sidebar.</p>
                </div>
                <div className={styles.destinationGrid}>
                    {destinations.map(({ label, detail, to, icon: Icon }) => (
                        <NavLink className={styles.destinationCard} key={to} to={to}>
                            <span className={styles.destinationIcon}>
                                <Icon aria-hidden="true" />
                            </span>
                            <span className={styles.destinationText}>
                                <b>{label}</b>
                                <small>{detail}</small>
                            </span>
                            <FiArrowRight aria-hidden="true" className={styles.destinationArrow} />
                        </NavLink>
                    ))}
                </div>
            </section>
        </div>
    </article>
);

export default NotFound;
