const promises = [
    { title: "Free delivery", detail: "On every order over $60", mark: "01" },
    { title: "Made to last", detail: "Thoughtful materials, useful for years", mark: "02" },
    { title: "Easy returns", detail: "A simple 30-day return window", mark: "03" },
];

const PromiseStrip = () => {
    return (
        <section className="container py-4" aria-label="Shopping benefits">
            <div className="row row-cols-1 row-cols-md-3 g-3 border-top border-bottom py-4">
                {promises.map((promise) => (
                    <div className="col" key={promise.title}>
                        <div className="d-flex align-items-start gap-3 px-md-3">
                            <span className="badge rounded-pill text-bg-light">{promise.mark}</span>
                            <div>
                                <h2 className="h6 fw-bold mb-1">{promise.title}</h2>
                                <p className="small text-secondary mb-0">{promise.detail}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default PromiseStrip;
