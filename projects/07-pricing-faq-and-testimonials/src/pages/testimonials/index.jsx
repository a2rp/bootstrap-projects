import React, { useState } from "react";
import { FiArrowLeft, FiArrowRight, FiStar } from "react-icons/fi";
import styles from "./styles.module.css";

const stories = [
    {
        quote: "We stopped spending our Monday morning figuring out where work lives. Everyone can see the next step, and the whole team gets time back.",
        name: "Maya Chen",
        role: "Co-founder, Fieldnote Studio",
        initials: "MC",
        color: "#e3f0a7",
    },
    {
        quote: "The plan comparison was refreshingly clear. We started small, then moved up only when our workflows actually needed it.",
        name: "Jordan Ellis",
        role: "Operations lead, Common Thread",
        initials: "JE",
        color: "#dce6ff",
    },
    {
        quote: "Our team has one shared view of projects now. New people can get oriented quickly instead of chasing updates across different tools.",
        name: "Priya Nair",
        role: "Program director, Open Table Co-op",
        initials: "PN",
        color: "#ffe3d9",
    },
];

const Testimonials = () => {
    const [activeStory, setActiveStory] = useState(0);
    const story = stories[activeStory];
    const move = (direction) => setActiveStory((current) => (current + direction + stories.length) % stories.length);

    return (
        <section id="stories" className={styles.stories} aria-labelledby="stories-title">
            <div className={styles.storyLayout}>
                <div className={styles.sectionCopy}>
                    <p className={styles.eyebrow}>Illustrative customer stories</p>
                    <h2 id="stories-title">Less chasing. More making.</h2>
                    <p>See how a clearer shared plan can change the rhythm of a team.</p>
                    <div className={styles.storyControls}>
                        <button type="button" aria-label="Previous story" onClick={() => move(-1)}><FiArrowLeft aria-hidden="true" /></button>
                        <span aria-live="polite">{String(activeStory + 1).padStart(2, "0")} <span>/</span> {String(stories.length).padStart(2, "0")}</span>
                        <button type="button" aria-label="Next story" onClick={() => move(1)}><FiArrowRight aria-hidden="true" /></button>
                    </div>
                </div>
                <article className={styles.quoteCard} aria-live="polite" aria-atomic="true">
                    <div className={styles.stars} aria-label="5 out of 5 stars">
                        {Array.from({ length: 5 }, (_, index) => <FiStar key={index} aria-hidden="true" />)}
                    </div>
                    <span className={styles.quoteMark} aria-hidden="true">“</span>
                    <blockquote>{story.quote}</blockquote>
                    <div className={styles.person}>
                        <span className={styles.avatar} style={{ "--avatar-color": story.color }} aria-hidden="true">{story.initials}</span>
                        <span><strong>{story.name}</strong><small>{story.role}</small></span>
                    </div>
                </article>
            </div>
            <div className={styles.storyDots} aria-label="Choose a story">
                {stories.map((item, index) => (
                    <button key={item.name} type="button" aria-label={`Show story ${index + 1} of ${stories.length}`} aria-pressed={index === activeStory} className={index === activeStory ? styles.activeDot : ""} onClick={() => setActiveStory(index)} />
                ))}
            </div>
        </section>
    );
};

export default Testimonials;
