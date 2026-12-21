import { Link } from "react-router-dom";

const formatDate = (value) =>
    new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(
        new Date(`${value}T12:00:00`),
    );

const ArticleCard = ({ article }) => (
    <article className="card h-100 border-0 bg-body-tertiary rounded-4 overflow-hidden">
        <Link
            className="ratio ratio-16x9 overflow-hidden"
            to={`/articles/${article.slug}`}
            aria-label={`Read ${article.title}`}
        >
            <img src={article.cover} alt={article.alt} className="w-100 h-100 object-fit-cover" />
        </Link>
        <div className="card-body p-4 d-flex flex-column">
            <div className="d-flex justify-content-between align-items-center gap-3 mb-3">
                <span className="badge rounded-pill text-bg-light border fw-medium">
                    {article.category}
                </span>
                <span className="small text-secondary">{article.readingTime} min read</span>
            </div>
            <h3 className="h4 fw-semibold mb-2">
                <Link
                    className="link-body-emphasis link-underline link-underline-opacity-0"
                    to={`/articles/${article.slug}`}
                >
                    {article.title}
                </Link>
            </h3>
            <p className="text-secondary mb-4">{article.summary}</p>
            <div className="mt-auto d-flex justify-content-between align-items-center gap-3 small">
                <span className="fw-medium">{article.author}</span>
                <time className="text-secondary" dateTime={article.date}>
                    {formatDate(article.date)}
                </time>
            </div>
        </div>
    </article>
);

export default ArticleCard;
