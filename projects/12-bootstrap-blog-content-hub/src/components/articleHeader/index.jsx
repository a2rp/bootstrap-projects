import { Link } from "react-router-dom";

const formatDate = (value) =>
    new Intl.DateTimeFormat("en", { month: "long", day: "numeric", year: "numeric" }).format(
        new Date(`${value}T12:00:00`),
    );

const ArticleHeader = ({ article }) => (
    <header className="mb-5">
        <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="breadcrumb small mb-0">
                <li className="breadcrumb-item">
                    <Link className="link-secondary" to="/">
                        Stories
                    </Link>
                </li>
                <li className="breadcrumb-item active" aria-current="page">
                    {article.category}
                </li>
            </ol>
        </nav>
        <div className="mx-auto text-center mb-4" style={{ maxWidth: "52rem" }}>
            <span className="badge rounded-pill text-bg-light border mb-3">{article.category}</span>
            <h1 className="display-4 fw-semibold lh-sm mb-3">{article.title}</h1>
            <p className="lead text-secondary mb-4">{article.summary}</p>
            <div className="d-flex flex-wrap justify-content-center align-items-center gap-2 small text-secondary">
                <span className="fw-semibold text-body">{article.author}</span>
                <span aria-hidden="true">·</span>
                <span>{article.authorRole}</span>
                <span aria-hidden="true">·</span>
                <time dateTime={article.date}>{formatDate(article.date)}</time>
                <span aria-hidden="true">·</span>
                <span>{article.readingTime} min read</span>
            </div>
        </div>
        <div className="ratio ratio-21x9 rounded-4 overflow-hidden">
            <img src={article.cover} alt={article.alt} className="w-100 h-100 object-fit-cover" />
        </div>
    </header>
);

export default ArticleHeader;
