import React from "react";
import { FiArrowUp } from "react-icons/fi";
import styles from "./styles.module.css";

const GoToTop = () => (
  <a className={styles.button} href="#home" aria-label="Back to top">
    <FiArrowUp aria-hidden="true" />
  </a>
);

export default GoToTop;
