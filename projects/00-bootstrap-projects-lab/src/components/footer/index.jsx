import { FiArrowUpRight } from "react-icons/fi";
import styles from "./styles.module.css";

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.inner}>
                <p className={styles.copyright}>
                    © {new Date().getFullYear()} Bootstrap Learning Lab. All rights reserved.
                </p>
                <p className={styles.credit}>
                    Built by{" "}
                    <a href="https://www.ashishranjan.net/" target="_blank" rel="noreferrer">
                        Ashish Ranjan
                        <FiArrowUpRight aria-hidden="true" />
                    </a>
                </p>
            </div>
        </footer>
    );
};

export default Footer;
