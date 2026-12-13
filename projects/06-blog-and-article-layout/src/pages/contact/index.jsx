import React, { useState } from "react";
import { FiArrowRight, FiMail } from "react-icons/fi";
import styles from "./styles.module.css";

const Contact = () => {
    const [email, setEmail] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (event) => {
        event.preventDefault();
        setSubmitted(true);
    };

    return (
        <section className={styles.contact} id="contact" aria-labelledby="contact-title">
            <div className={`container ${styles.content}`}>
                <p className={styles.issue}>A note from The Margin <span aria-hidden="true">/</span> Occasional, considered reading</p>
                <FiMail className={styles.icon} aria-hidden="true" />
                <h2 id="contact-title">A little room in your inbox.</h2>
                <p className={styles.description}>Get a short letter when a new story is published. No weekly pressure, just an occasional idea worth keeping.</p>
                <form className={styles.form} onSubmit={handleSubmit}>
                    <label className="visually-hidden" htmlFor="newsletter-email">Email address</label>
                    <input
                        id="newsletter-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(event) => { setEmail(event.target.value); setSubmitted(false); }}
                        required
                    />
                    <button type="submit">Join the reading list <FiArrowRight aria-hidden="true" /></button>
                </form>
                <p className={styles.note} role="status" aria-live="polite">
                    {submitted ? "Demo subscription confirmed. This example does not send or save your email." : "A small demo form. Your email is not sent or stored."}
                </p>
            </div>
        </section>
    );
};

export default Contact;
