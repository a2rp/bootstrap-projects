import { LuArrowUpRight } from "react-icons/lu";
import styles from "./styles.module.css";

const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <p>© {year} | All rights reserved.</p>
            <p>
                Developed by{" "}
                <a href="https://www.ashishranjan.net/" target="_blank" rel="noreferrer">
                    Ashish Ranjan
                    <LuArrowUpRight aria-hidden="true" />
                </a>
            </p>
        </footer>
    );
};

export default Footer;
