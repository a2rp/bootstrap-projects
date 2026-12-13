import styles from "./styles.module.css";

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <p>
                {"\u00A9"} {new Date().getFullYear()} | All rights reserved.
            </p>
            <p>
                Developed by{" "}
                <a href="https://www.ashishranjan.net/" target="_blank" rel="noreferrer">
                    Ashish Ranjan
                </a>
            </p>
        </footer>
    );
};

export default Footer;
