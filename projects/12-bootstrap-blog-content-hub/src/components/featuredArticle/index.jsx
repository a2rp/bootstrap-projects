import { Link } from "react-router-dom";

const formatDate = (value) =>
    new Intl.DateTimeFormat("en", { month: "long", day: "numeric", year: "numeric" }).format(
        new Date(`${value}T12:00:00`),
    );

const FeaturedArticle = ({ article }) => {
    if (!article) return null;

    return (
        <article className="row g-4 g-lg-5 align-items-center bg-body-tertiary rounded-4 p-3 p-md-4 p-lg-5">
            <div className="col-lg-7">
                <div className="ratio ratio-4x3 rounded-4 overflow-hidden">
                    <img
                        src={article.cover}
                        alt={article.alt}
                        className="w-100 h-100 object-fit-cover"
                    />
                </div>
            </div>
            <div className="col-lg-5">
                <p className="small fw-semibold text-uppercase text-secondary mb-3">
                    Editor&apos;s pick <span aria-hidden="true">·</span> {article.category}
                </p>
                <h1 className="display-5 fw-semibold lh-sm mb-3">{article.title}</h1>
                <p className="fs-5 text-secondary mb-4">{article.summary}</p>
                <p className="text-secondary small mb-4">
                    By <span className="text-body fw-semibold">{article.author}</span>
                    <span aria-hidden="true"> · </span>
                    {formatDate(article.date)}
                    <span aria-hidden="true"> · </span>
                    {article.readingTime} min read
                </p>
                <Link
                    className="btn btn-dark rounded-pill px-4 py-2"
                    to={`/articles/${article.slug}`}
                >
                    Read the story <i className="bi bi-arrow-up-right ms-2" aria-hidden="true" />
                </Link>
            </div>
        </article>
    );
};

export default FeaturedArticle;
