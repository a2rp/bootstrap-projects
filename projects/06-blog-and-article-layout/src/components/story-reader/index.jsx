import React, { useEffect, useRef } from "react";
import { FiArrowUpRight, FiClock, FiX } from "react-icons/fi";
import styles from "./styles.module.css";

const StoryReader = ({ story, onClose }) => {
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (story && dialog && !dialog.open) dialog.showModal();
        if (!story && dialog?.open) dialog.close();
    }, [story]);

    if (!story) return null;

    return (
        <dialog
            ref={dialogRef}
            className={styles.dialog}
            aria-labelledby="reader-title"
            onClose={onClose}
            onClick={(event) => {
                if (event.target === event.currentTarget) event.currentTarget.close();
            }}
        >
            <article className={styles.article}>
                <header className={styles.header}>
                    <div><p className={styles.eyebrow}>{story.category} / The Margin</p><p className={styles.meta}>{story.author} <span>/</span> <time dateTime={story.dateTime}>{story.date}</time> <span>/</span> <FiClock aria-hidden="true" /> {story.readTime}</p></div>
                    <button className={styles.close} type="button" aria-label="Close article" onClick={() => dialogRef.current?.close()}><FiX aria-hidden="true" /></button>
                </header>
                <h2 id="reader-title">{story.title}</h2>
                <p className={styles.deck}>{story.excerpt}</p>
                <div className={styles.articleBody}>
                    {story.paragraphs.map((paragraph, index) => <p key={`${story.id}-${index}`}>{paragraph}</p>)}
                </div>
                <footer className={styles.articleFooter}>
                    <span>Thank you for reading.</span>
                    <a href="#articles" onClick={() => dialogRef.current?.close()}>Back to the archive <FiArrowUpRight aria-hidden="true" /></a>
                </footer>
            </article>
        </dialog>
    );
};

export default StoryReader;
