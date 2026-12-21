import ArticleCard from "../articleCard/index.jsx";

const ArticleGrid = ({ articles }) => {
    if (!articles.length) {
        return (
            <div className="bg-body-tertiary rounded-4 p-5 text-center" role="status">
                <i className="bi bi-journal-x fs-2 text-secondary" aria-hidden="true" />
                <h3 className="h4 mt-3">No stories in this category yet</h3>
                <p className="text-secondary mb-0">Choose another topic to keep reading.</p>
            </div>
        );
    }

    return (
        <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4">
            {articles.map((article) => (
                <div className="col" key={article.slug}>
                    <ArticleCard article={article} />
                </div>
            ))}
        </div>
    );
};

export default ArticleGrid;
