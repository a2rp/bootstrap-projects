const categories = [
    { name: "Drinkware", detail: "Hydration, made simple", number: "01" },
    { name: "Carry", detail: "Ready for the everyday", number: "02" },
    { name: "Desk", detail: "A calmer workday", number: "03" },
    { name: "Home", detail: "Small comforts, well made", number: "04" },
];

const CategoryShowcase = () => {
    return (
        <section className="container py-4 py-lg-5" id="collections" aria-labelledby="collections-title">
            <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
                <div>
                    <p className="text-uppercase text-secondary small fw-semibold mb-2">Find your everyday</p>
                    <h2 className="h3 fw-bold mb-0" id="collections-title">Shop by collection</h2>
                </div>
                <a className="link-dark" href="#shop">View everything <span aria-hidden="true">→</span></a>
            </div>
            <div className="row row-cols-2 row-cols-lg-4 g-3">
                {categories.map((category) => (
                    <div className="col" key={category.name}>
                        <a className="card h-100 text-decoration-none text-dark border-0 bg-body-tertiary" href="#shop">
                            <div className="card-body p-3 p-lg-4">
                                <span className="badge text-bg-light mb-4">{category.number}</span>
                                <h3 className="h5 fw-bold mb-1">{category.name}</h3>
                                <p className="small text-secondary mb-0">{category.detail}</p>
                            </div>
                        </a>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default CategoryShowcase;
