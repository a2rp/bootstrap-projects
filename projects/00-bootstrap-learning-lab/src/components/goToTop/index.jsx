import { FiArrowUp } from "react-icons/fi";
import styles from "./styles.module.css";

const GoToTop = ({ isFooterNear, isVisible, onClick }) => {
    return (
        <button
            aria-label="Go to top"
            aria-hidden={!isVisible}
            className={`${styles.button} ${isVisible ? styles.visible : ""} ${isFooterNear ? styles.aboveFooter : ""}`}
            onClick={onClick}
            tabIndex={isVisible ? 0 : -1}
            type="button"
        >
            <FiArrowUp aria-hidden="true" />
        </button>
    );
};

export default GoToTop;
