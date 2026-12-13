import React, { useState } from "react";
import { FiArrowUpRight, FiMinus, FiPlus } from "react-icons/fi";
import styles from "./styles.module.css";

const questions = [
    {
        question: "Can I try Tandem before choosing a paid plan?",
        answer: "Yes. The Starter plan is free, so your team can set up a few projects and see whether the workflow fits before upgrading.",
    },
    {
        question: "What changes when I choose yearly billing?",
        answer: "The Growth and Scale examples show a lower per-person monthly price when billed yearly. The Starter plan remains free. The billing switch above updates the displayed amounts so you can compare both options.",
    },
    {
        question: "Can I change plans later?",
        answer: "The plan examples are designed to make it easy to start with the basics and move to a larger plan as a team needs more seats, projects, or controls.",
    },
    {
        question: "How are team members counted?",
        answer: "Paid plan prices are shown per person, per month. For example, a team of five on Growth would multiply the displayed monthly rate by five.",
    },
    {
        question: "Is there a setup fee or a long contract?",
        answer: "There is no setup fee in these plan examples. Monthly and yearly billing are shown separately so teams can choose the commitment that makes sense for them.",
    },
    {
        question: "Can I cancel whenever I need to?",
        answer: "You can move to another plan when your requirements change. Review the billing period you select and the plan details before confirming a real subscription.",
    },
];

const FAQ = () => {
    const [openQuestion, setOpenQuestion] = useState(0);

    return (
        <section id="faq" className={styles.faq} aria-labelledby="faq-title">
            <div className={styles.faqIntro}>
                <p className={styles.eyebrow}>The useful details</p>
                <h2 id="faq-title">A few things you might be wondering.</h2>
                <p>Quick answers to help you compare the plans with confidence.</p>
                <a href="#pricing">Back to plan comparison <FiArrowUpRight aria-hidden="true" /></a>
            </div>
            <div className={styles.questionList}>
                {questions.map((item, index) => {
                    const isOpen = openQuestion === index;
                    const answerId = `faq-answer-${index + 1}`;
                    return (
                        <article className={`${styles.question} ${isOpen ? styles.questionOpen : ""}`} key={item.question}>
                            <h3>
                                <button type="button" aria-expanded={isOpen} aria-controls={answerId} onClick={() => setOpenQuestion(isOpen ? -1 : index)}>
                                    <span>{item.question}</span>
                                    {isOpen ? <FiMinus aria-hidden="true" /> : <FiPlus aria-hidden="true" />}
                                </button>
                            </h3>
                            <div className={styles.answer} id={answerId} hidden={!isOpen}>
                                <p>{item.answer}</p>
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
};

export default FAQ;
