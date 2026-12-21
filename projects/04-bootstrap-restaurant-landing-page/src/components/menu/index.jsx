import menuData from "../../data/menuData";
import SectionHeading from "../sectionHeading";

const priceFormatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
});

function Menu() {
    return (
        <section id="menu" className="bg-body-tertiary py-5" aria-label="Restaurant menu">
            <div className="container">
                <div className="row justify-content-between align-items-end g-3 mb-4">
                    <div className="col-lg-8">
                        <SectionHeading
                            eyebrow="From our kitchen"
                            title="A menu with a little spark."
                            description="Seasonal Indian cooking, made to order and best enjoyed together."
                            className="mb-0"
                        />
                    </div>
                    <p className="col-lg-4 small text-body-secondary mb-lg-4">
                        Sample menu and prices for this frontend demonstration. Please check with a
                        restaurant for current ingredients and allergen information.
                    </p>
                </div>

                <ul className="nav nav-tabs mb-4" id="menu-category-tabs" role="tablist">
                    {menuData.map((category, index) => (
                        <li className="nav-item" role="presentation" key={category.id}>
                            <button
                                className={`nav-link${index === 0 ? " active" : ""}`}
                                id={`${category.id}-tab`}
                                data-bs-toggle="tab"
                                data-bs-target={`#${category.id}`}
                                type="button"
                                role="tab"
                                aria-controls={category.id}
                                aria-selected={index === 0}
                            >
                                {category.label}
                            </button>
                        </li>
                    ))}
                </ul>

                <div className="tab-content" id="menu-category-content">
                    {menuData.map((category, index) => (
                        <div
                            className={`tab-pane fade${index === 0 ? " show active" : ""}`}
                            id={category.id}
                            role="tabpanel"
                            aria-labelledby={`${category.id}-tab`}
                            tabIndex="0"
                            key={category.id}
                        >
                            <div className="d-flex flex-wrap justify-content-between align-items-baseline gap-2 mb-3">
                                <h3 className="h4 mb-0">{category.label}</h3>
                                <p className="text-body-secondary mb-0">{category.introduction}</p>
                            </div>
                            <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3">
                                {category.dishes.map((dish) => (
                                    <div className="col" key={dish.id}>
                                        <article className="card h-100 shadow-sm">
                                            <div className="card-body d-flex flex-column">
                                                <div className="d-flex justify-content-between gap-3 align-items-start">
                                                    <h4 className="h5 card-title">{dish.name}</h4>
                                                    <span className="fw-semibold text-nowrap">
                                                        {priceFormatter.format(dish.price)}
                                                    </span>
                                                </div>
                                                <p className="card-text text-body-secondary">
                                                    {dish.description}
                                                </p>
                                                <ul
                                                    className="list-inline mt-auto mb-0"
                                                    aria-label="Dietary labels"
                                                >
                                                    {dish.dietary.map((label) => (
                                                        <li
                                                            className="list-inline-item"
                                                            key={label}
                                                        >
                                                            <span className="badge text-bg-light border">
                                                                {label}
                                                            </span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </article>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Menu;
