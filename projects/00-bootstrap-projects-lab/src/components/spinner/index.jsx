import styles from "./styles.module.css";

const Spinner = () => {
    return (
        <div className={styles.container} role="status" aria-label="Loading">
            <span className={styles.spinner} aria-hidden="true" />
        </div>
    );
};

export default Spinner;
