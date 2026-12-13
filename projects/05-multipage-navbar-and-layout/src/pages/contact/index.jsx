import React from "react";
import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail, FiMapPin } from "react-icons/fi";
import styles from "./styles.module.css";

const contacts = [
    { label: "GitHub", href: "https://github.com/a2rp", Icon: FiGithub },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aashishranjan", Icon: FiLinkedin },
];

const Contact = () => (
    <section className={styles.contact} id="contact" aria-labelledby="contact-title">
        <div className={`container ${styles.content}`}>
            <div className={styles.copy}>
                <p className={styles.eyebrow}>Contact / Start a conversation</p>
                <h2 id="contact-title">Have a project to bring into focus?</h2>
                <p className={styles.intro}>Share what you are working on, what needs to change, and the next decision you are trying to make.</p>
                <a className={styles.email} href="mailto:ash.ranjan09@gmail.com"><FiMail aria-hidden="true" /> ash.ranjan09@gmail.com <FiArrowUpRight aria-hidden="true" /></a>
                <div className={styles.location}><FiMapPin aria-hidden="true" /> Bengaluru, India</div>
            </div>
            <aside className={styles.contactCard} aria-labelledby="contact-card-title">
                <div className={styles.cardTop}><span>Open channel</span><span className={styles.online}><i aria-hidden="true" /> Available</span></div>
                <h3 id="contact-card-title">Pick a place to say hello.</h3>
                <p>For project questions, collaboration, or a useful exchange of ideas.</p>
                <nav className={styles.links} aria-label="Contact and social links">
                    {contacts.map(({ label, href, Icon }) => (
                        <a href={href} key={label} target="_blank" rel="noreferrer">
                            <Icon aria-hidden="true" /> {label} <FiArrowUpRight aria-hidden="true" />
                        </a>
                    ))}
                </nav>
                <span className={styles.cardIndex}>STUDIO WORKBENCH / 2026</span>
            </aside>
        </div>
    </section>
);

export default Contact;
