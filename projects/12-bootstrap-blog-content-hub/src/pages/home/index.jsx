import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import ArticleGrid from "../../components/articleGrid/index.jsx";
import CategoryFilter from "../../components/categoryFilter/index.jsx";
import FeaturedArticle from "../../components/featuredArticle/index.jsx";
import NewsletterForm from "../../components/newsletterForm/index.jsx";
import Pagination from "../../components/pagination/index.jsx";
import SectionHeading from "../../components/sectionHeading/index.jsx";
import { articleCategories, articles, articlesPerPage } from "../../data/articleData.js";

const Home = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const requestedCategory = searchParams.get("category") || articleCategories[0];
    const activeCategory = articleCategories.includes(requestedCategory)
        ? requestedCategory
        : articleCategories[0];
    const requestedPage = Number.parseInt(searchParams.get("page") || "1", 10);
    const featuredArticle = articles.find((article) => article.featured);
    const listingArticles = articles.filter((article) => !article.featured);

    const counts = useMemo(
        () =>
            articleCategories.reduce((result, category) => {
                result[category] =
                    category === articleCategories[0]
                        ? listingArticles.length
                        : listingArticles.filter((article) => article.category === category).length;
                return result;
            }, {}),
        [listingArticles],
    );

    const filteredArticles =
        activeCategory === articleCategories[0]
            ? listingArticles
            : listingArticles.filter((article) => article.category === activeCategory);
    const totalPages = Math.max(1, Math.ceil(filteredArticles.length / articlesPerPage));
    const currentPage = Number.isNaN(requestedPage)
        ? 1
        : Math.min(Math.max(requestedPage, 1), totalPages);
    const visibleArticles = filteredArticles.slice(
        (currentPage - 1) * articlesPerPage,
        currentPage * articlesPerPage,
    );

    const updateQuery = (category, page) => {
        const nextParams = new URLSearchParams(searchParams);

        if (category === articleCategories[0]) nextParams.delete("category");
        else nextParams.set("category", category);

        if (page <= 1) nextParams.delete("page");
        else nextParams.set("page", String(page));

        setSearchParams(nextParams);
    };

    return (
        <main>
            <div className="container py-4 py-lg-5">
                <div className="mb-5">
                    <FeaturedArticle article={featuredArticle} />
                </div>

                <section className="py-3 py-lg-4" id="stories" aria-label="Latest stories">
                    <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-end gap-3 mb-4">
                        <SectionHeading
                            eyebrow="From the journal"
                            title="Stories for curious minds"
                            description="Notes on making, noticing, and finding a little more meaning in the everyday."
                            className="mb-0"
                        />
                        <p className="small text-secondary mb-1" aria-live="polite">
                            {filteredArticles.length}{" "}
                            {filteredArticles.length === 1 ? "story" : "stories"}
                        </p>
                    </div>
                    <div className="mb-4">
                        <CategoryFilter
                            categories={articleCategories}
                            activeCategory={activeCategory}
                            counts={counts}
                            onCategoryChange={(category) => updateQuery(category, 1)}
                        />
                    </div>
                    <ArticleGrid articles={visibleArticles} />
                    <div className="d-flex flex-column align-items-center gap-3 mt-4">
                        {totalPages > 1 && (
                            <p className="small text-secondary mb-0">
                                Page {currentPage} of {totalPages}
                            </p>
                        )}
                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPageChange={(page) => updateQuery(activeCategory, page)}
                        />
                    </div>
                </section>

                <div className="mt-5 pt-3">
                    <NewsletterForm />
                </div>
            </div>
        </main>
    );
};

export default Home;
