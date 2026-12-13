import styles from "./styles.module.css";

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.inner}>
                <p className={styles.copyright}>
                    © {new Date().getFullYear()} Bootstrap Projects Lab. All rights reserved.
                </p>
                <p className={styles.credit}>
                    Built by{" "}
                    <a href="https://www.ashishranjan.net/" target="_blank" rel="noreferrer">
                        Ashish Ranjan
                    </a>
                    <a className={styles.topLink} href="#top">
                        Back to top
                    </a>
                </p>
            </div>
        </footer>
    );
};

export default Footer;
