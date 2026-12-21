const categoryIcons = {
    All: "bi-grid-3x3-gap",
    Photos: "bi-image",
    Videos: "bi-play-btn",
    Nature: "bi-flower1",
    Travel: "bi-compass",
    Architecture: "bi-buildings",
};

function CategoryFilter({ categories, activeCategory, onCategoryChange, getCount }) {
    return (
        <div className="d-flex flex-wrap gap-2" role="group" aria-label="Filter gallery media">
            {categories.map((category) => {
                const selected = activeCategory === category;

                return (
                    <button
                        className={`btn rounded-pill px-3 ${selected ? "btn-dark" : "btn-outline-secondary"}`}
                        type="button"
                        key={category}
                        aria-pressed={selected}
                        onClick={() => onCategoryChange(category)}
                    >
                        <i
                            className={`bi ${categoryIcons[category] || "bi-tag"} me-2`}
                            aria-hidden="true"
                        />
                        {category}
                        <span
                            className={`badge rounded-pill ms-2 ${selected ? "text-bg-light" : "text-bg-secondary"}`}
                        >
                            {getCount(category)}
                        </span>
                    </button>
                );
            })}
        </div>
    );
}

export default CategoryFilter;
