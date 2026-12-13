import React from "react";
import { FiArrowUp } from "react-icons/fi";
import styles from "./styles.module.css";

const GoToTop = () => (
  <button className={styles.button} type="button" aria-label="Scroll to top">
    <FiArrowUp aria-hidden="true" />
  </button>
);

export default GoToTop;
