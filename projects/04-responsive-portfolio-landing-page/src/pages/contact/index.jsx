import React from "react";
import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import styles from "./styles.module.css";

const contactLinks = [
    { label: "GitHub", href: "https://github.com/a2rp", Icon: FiGithub },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aashishranjan", Icon: FiLinkedin },
];

const Contact = () => (
    <section className={styles.contact} id="contact" aria-labelledby="contact-title">
        <div className={`container ${styles.content}`}>
            <p className={styles.eyebrow}>Have a project in mind?</p>
            <h2 id="contact-title">Let&apos;s make something <span>useful.</span></h2>
            <p className={styles.intro}>Have a question, an idea, or a project to discuss? Send me a note and tell me what you are building.</p>
            <a className={styles.emailButton} href="mailto:ash.ranjan09@gmail.com">
                <FiMail aria-hidden="true" /> ash.ranjan09@gmail.com <FiArrowUpRight aria-hidden="true" />
            </a>
            <div className={styles.bottomRow}>
                <span className={styles.location}>Based in Bengaluru, India</span>
                <nav className={styles.links} aria-label="More ways to connect">
                    {contactLinks.map(({ label, href, Icon }) => (
                        <a href={href} key={label} target="_blank" rel="noreferrer">
                            <Icon aria-hidden="true" /> {label} <FiArrowUpRight aria-hidden="true" />
                        </a>
                    ))}
                </nav>
            </div>
        </div>
    </section>
);

export default Contact;
