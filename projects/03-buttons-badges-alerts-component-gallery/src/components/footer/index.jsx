import { FiArrowUpRight } from "react-icons/fi";
import styles from "./styles.module.css";

const Footer = () => (
    <footer className={styles.footer}>
        <p className={styles.copyright}>© {new Date().getFullYear()} | All rights reserved.</p>
        <p className={styles.credit}>
            Developed by <a href="https://www.ashishranjan.net/">Ashish Ranjan</a>
            <FiArrowUpRight aria-hidden="true" />
        </p>
    </footer>
);

export default Footer;
