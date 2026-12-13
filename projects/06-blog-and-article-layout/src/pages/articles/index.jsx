import React, { useMemo, useState } from "react";
import { FiArrowUpRight, FiSearch } from "react-icons/fi";
import { articles } from "../../data/articles";
import styles from "./styles.module.css";

const categories = ["All stories", "Ideas", "Design", "Technology", "Culture"];

const Articles = ({ onRead }) => {
    const [category, setCategory] = useState("All stories");
    const [query, setQuery] = useState("");
    const visibleArticles = useMemo(() => articles.filter((article) => {
        const matchesCategory = category === "All stories" || article.category === category;
        const text = `${article.title} ${article.excerpt} ${article.author} ${article.category}`.toLowerCase();
        return matchesCategory && text.includes(query.trim().toLowerCase());
    }), [category, query]);

    return (
        <section className={styles.articles} id="articles" aria-labelledby="articles-title">
            <div className={`container ${styles.content}`}>
                <div className={styles.sectionHeading}>
                    <div><p className={styles.eyebrow}>The archive / 04 stories</p><h2 id="articles-title">Ideas to spend time with.</h2></div>
                    <p>Essays and field notes for the work of noticing, making, and learning.</p>
                </div>
                <div className={styles.controls}>
                    <div className={styles.filters} role="group" aria-label="Filter stories by category">
                        {categories.map((item) => (
                            <button
                                className={`${styles.filter} ${category === item ? styles.selected : ""}`}
                                type="button"
                                aria-pressed={category === item}
                                key={item}
                                onClick={() => setCategory(item)}
                            >
                                {item}
                            </button>
                        ))}
                    </div>
                    <label className={styles.search}>
                        <FiSearch aria-hidden="true" />
                        <span className="visually-hidden">Search stories</span>
                        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the journal" />
                    </label>
                </div>
                <div className="row g-4">
                    {visibleArticles.map((article, index) => (
                        <div className="col-md-6 col-xl-4" key={article.id}>
                            <article className={styles.card}>
                                <div className={`${styles.cover} ${styles[article.cover]}`} aria-hidden="true">
                                    <span>{article.category}</span><strong>{String(index + 1).padStart(2, "0")}</strong><i />
                                </div>
                                <div className={styles.cardBody}>
                                    <p className={styles.cardCategory}>{article.category} <span>/</span> {article.readTime}</p>
                                    <h3>{article.title}</h3>
                                    <p className={styles.excerpt}>{article.excerpt}</p>
                                    <div className={styles.cardMeta}>
                                        <span>By {article.author}</span>
                                        <time dateTime={article.dateTime}>{article.date}</time>
                                    </div>
                                    <button className={styles.readLink} type="button" onClick={() => onRead(article)}>Read story <FiArrowUpRight aria-hidden="true" /></button>
                                </div>
                            </article>
                        </div>
                    ))}
                </div>
                {visibleArticles.length === 0 && <p className={styles.empty} role="status">No stories match that search. Try another word or category.</p>}
                <p className={styles.resultCount} aria-live="polite">Showing {visibleArticles.length} of {articles.length} stories</p>
            </div>
        </section>
    );
};

export default Articles;
