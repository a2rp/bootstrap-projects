const ProductCard = ({ product, onAddToBag }) => {
    return (
        <article className="card h-100 border-0 shadow-sm">
            <div className="ratio ratio-4x3 bg-body-tertiary overflow-hidden rounded-top">
                <img
                    className="w-100 h-100 object-fit-cover"
                    src={product.image}
                    alt={product.imageAlt}
                    loading="lazy"
                />
            </div>
            <div className="card-body d-flex flex-column p-3 p-lg-4">
                <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                    <span className="badge text-bg-light">{product.category}</span>
                    {product.label && <span className="badge text-bg-success">{product.label}</span>}
                </div>
                <h3 className="h5 fw-semibold mb-1">{product.name}</h3>
                <p className="small text-secondary flex-grow-1">{product.description}</p>
                <div className="d-flex justify-content-between align-items-center gap-2 mt-2">
                    <span className="fw-bold">${product.price.toFixed(2)}</span>
                    <button className="btn btn-sm btn-dark" type="button" onClick={() => onAddToBag(product)}>
                        Add to bag
                    </button>
                </div>
            </div>
        </article>
    );
};

export default ProductCard;
