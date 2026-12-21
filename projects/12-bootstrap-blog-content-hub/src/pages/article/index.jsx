import { useParams } from "react-router-dom";
import ArticleContent from "../../components/articleContent/index.jsx";
import ArticleHeader from "../../components/articleHeader/index.jsx";
import RelatedArticles from "../../components/relatedArticles/index.jsx";
import { articles } from "../../data/articleData.js";
import NotFound from "../notFound/index.jsx";

const ArticlePage = () => {
    const { slug } = useParams();
    const article = articles.find((item) => item.slug === slug);

    if (!article) return <NotFound />;

    return (
        <main>
            <div className="container py-4 py-lg-5">
                <ArticleHeader article={article} />
                <ArticleContent blocks={article.content} />
                <RelatedArticles currentArticle={article} />
            </div>
        </main>
    );
};

export default ArticlePage;
