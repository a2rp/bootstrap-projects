import ArticleGrid from "../articleGrid/index.jsx";
import SectionHeading from "../sectionHeading/index.jsx";
import { articles } from "../../data/articleData.js";

const RelatedArticles = ({ currentArticle }) => {
    const categoryMatches = articles.filter(
        (article) =>
            article.slug !== currentArticle.slug && article.category === currentArticle.category,
    );
    const fallbackStories = articles.filter((article) => article.slug !== currentArticle.slug);
    const related = (categoryMatches.length ? categoryMatches : fallbackStories).slice(0, 3);

    return (
        <section className="mt-5 pt-4 border-top" aria-label="More stories to read">
            <SectionHeading
                eyebrow="Keep exploring"
                title="More stories for you"
                description={`A few more notes from ${currentArticle.category.toLowerCase()} and beyond.`}
            />
            <ArticleGrid articles={related} />
        </section>
    );
};

export default RelatedArticles;
