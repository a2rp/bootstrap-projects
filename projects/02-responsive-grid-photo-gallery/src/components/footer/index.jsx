import { LuArrowUpRight } from "react-icons/lu";
import styles from "./styles.module.css";

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <p>Made for curious eyes and quiet moments.</p>
            <a href="https://www.ashishranjan.net/" target="_blank" rel="noreferrer">
                Visit Ashish&apos;s portfolio
                <LuArrowUpRight aria-hidden="true" />
            </a>
        </footer>
    );
};

export default Footer;
