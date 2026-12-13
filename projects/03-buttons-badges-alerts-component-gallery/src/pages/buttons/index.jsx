import { useState } from "react";
import { FiArrowRight, FiCheck, FiDownload, FiLoader, FiPlus } from "react-icons/fi";
import styles from "./styles.module.css";

const buttonVariants = [
    ["Primary", "btn-primary"],
    ["Secondary", "btn-secondary"],
    ["Success", "btn-success"],
    ["Danger", "btn-danger"],
    ["Warning", "btn-warning"],
    ["Info", "btn-info"],
    ["Outline primary", "btn-outline-primary"],
    ["Outline dark", "btn-outline-dark"],
];

const Buttons = () => {
    const [lastAction, setLastAction] = useState("");
    const [selectedSize, setSelectedSize] = useState("Regular");

    return (
        <section className={styles.buttons} id="buttons" aria-labelledby="buttons-title">
            <header className={styles.heading}>
                <p className={styles.eyebrow}>01 / Buttons</p>
                <h2 id="buttons-title">Make the next action clear.</h2>
                <p>Use visual weight to show priority. Keep each label short, specific, and easy to scan.</p>
            </header>

            <div className={styles.layout}>
                <div className={styles.demoCard}>
                    <div className={styles.cardHeading}>
                        <div><span className={styles.kicker}>VARIANTS</span><h3>Action styles</h3></div>
                        <span className={styles.count}>8 examples</span>
                    </div>
                    <div className={styles.buttonGrid}>
                        {buttonVariants.map(([label, variant]) => (
                            <button
                                className={`btn ${variant}`}
                                key={variant}
                                onClick={() => setLastAction(label)}
                                type="button"
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                    <div className={styles.sizeControls}>
                        <div>
                            <span className={styles.kicker}>SIZES</span>
                            <div className="btn-group" role="group" aria-label="Choose a button size">
                                {["Small", "Regular", "Large"].map((size) => (
                                    <button
                                        aria-pressed={selectedSize === size}
                                        className={`btn ${selectedSize === size ? "btn-dark" : "btn-outline-dark"}`}
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        type="button"
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <button className={`btn btn-primary ${selectedSize === "Large" ? "btn-lg" : selectedSize === "Small" ? "btn-sm" : ""}`} type="button" onClick={() => setLastAction(`${selectedSize} preview`)}>
                            {selectedSize} preview <FiArrowRight aria-hidden="true" />
                        </button>
                    </div>
                    <p className={styles.feedback} role="status" aria-live="polite">
                        {lastAction ? `${lastAction} button selected.` : "Try a button to see its demo response."}
                    </p>
                </div>

                <aside className={styles.patternCard} aria-label="Useful button patterns">
                    <span className={styles.kicker}>COMMON PATTERNS</span>
                    <h3>State and meaning</h3>
                    <div className={styles.patternRow}>
                        <span>Save a change</span>
                        <button className="btn btn-primary btn-sm" type="button"><FiCheck aria-hidden="true" /> Save</button>
                    </div>
                    <div className={styles.patternRow}>
                        <span>Start something new</span>
                        <button className="btn btn-outline-primary btn-sm" type="button"><FiPlus aria-hidden="true" /> Create</button>
                    </div>
                    <div className={styles.patternRow}>
                        <span>Download a file</span>
                        <button className="btn btn-outline-dark btn-sm" type="button"><FiDownload aria-hidden="true" /> Download</button>
                    </div>
                    <div className={styles.patternRow}>
                        <span>Unavailable action</span>
                        <button className="btn btn-secondary btn-sm" disabled type="button">Disabled</button>
                    </div>
                    <div className={styles.codeExample}>
                        <span className={styles.kicker}>BOOTSTRAP EXAMPLE</span>
                        <code>&lt;button className="btn btn-primary"&gt;Save&lt;/button&gt;</code>
                    </div>
                    <p className={styles.tip}><FiLoader aria-hidden="true" /> Disable a submit button while work is in progress to prevent duplicate actions.</p>
                </aside>
            </div>
        </section>
    );
};

export default Buttons;
