import { FiArrowRight, FiBookOpen } from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const BootstrapTopicPage = ({ section, topic }) => {
    const title = topic?.label ?? section.title;

    return (
        <section className={styles.page}>
            <p className={styles.eyebrow}>BOOTSTRAP LEARNING LAB</p>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                <NavLink to="/">Home</NavLink>
                <span aria-hidden="true">/</span>
                {topic ? (
                    <>
                        <NavLink to={section.to}>{section.title}</NavLink>
                        <span aria-hidden="true">/</span>
                        <span aria-current="page">{topic.label}</span>
                    </>
                ) : (
                    <span aria-current="page">{section.title}</span>
                )}
            </nav>

            <header className={styles.heading}>
                <span className={styles.icon} aria-hidden="true">
                    <FiBookOpen />
                </span>
                <div>
                    <p>{topic ? section.title : "Bootstrap topic"}</p>
                    <h1>{title}</h1>
                </div>
            </header>

            {topic ? (
                <div className={styles.lesson}>
                    <h2>Lesson workspace</h2>
                    <p>
                        This page is the dedicated route for <strong>{topic.label}</strong>.
                        Beginner-friendly explanations, examples, and exercises can be added here.
                    </p>
                    <NavLink className={styles.backLink} to={section.to}>
                        <FiArrowRight aria-hidden="true" />
                        Browse {section.title} topics
                    </NavLink>
                </div>
            ) : (
                <>
                    <p className={styles.intro}>
                        Explore the {section.title.toLowerCase()} part of Bootstrap. Choose a subtopic
                        to open its dedicated lesson page.
                    </p>
                    <div className={styles.topicGrid}>
                        {section.items.map((item) => (
                            <NavLink className={styles.topicCard} key={item.to} to={item.to}>
                                <span>{item.label}</span>
                                <FiArrowRight aria-hidden="true" />
                            </NavLink>
                        ))}
                    </div>
                </>
            )}
        </section>
    );
};

export default BootstrapTopicPage;
