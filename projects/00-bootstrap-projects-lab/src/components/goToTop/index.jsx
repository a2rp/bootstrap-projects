import styles from "./styles.module.css";

const GoToTop = ({ isVisible, onClick }) => {
    return (
        <button
            aria-label="Go to top"
            aria-hidden={!isVisible}
            className={`${styles.button} ${isVisible ? styles.visible : ""}`}
            onClick={onClick}
            tabIndex={isVisible ? 0 : -1}
            type="button"
        >
            <span aria-hidden="true">↑</span>
        </button>
    );
};

export default GoToTop;
