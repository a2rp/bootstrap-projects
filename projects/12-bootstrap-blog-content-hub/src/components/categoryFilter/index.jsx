const CategoryFilter = ({ categories, activeCategory, counts, onCategoryChange }) => (
    <div className="d-flex flex-wrap gap-2" role="group" aria-label="Filter stories by category">
        {categories.map((category) => {
            const isActive = activeCategory === category;

            return (
                <button
                    className={`btn btn-sm rounded-pill px-3 ${isActive ? "btn-dark" : "btn-outline-secondary"}`}
                    type="button"
                    key={category}
                    aria-pressed={isActive}
                    onClick={() => onCategoryChange(category)}
                >
                    {category}
                    <span className="ms-2 opacity-75">{counts[category] ?? 0}</span>
                </button>
            );
        })}
    </div>
);

export default CategoryFilter;
