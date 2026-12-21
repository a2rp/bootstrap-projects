const ArticleContent = ({ blocks }) => (
    <div className="mx-auto fs-5 lh-lg" style={{ maxWidth: "46rem" }}>
        {blocks.map((block, index) => {
            if (block.type === "heading") {
                return (
                    <h2 className="h3 fw-semibold lh-sm mt-5 mb-3" key={`${block.type}-${index}`}>
                        {block.text}
                    </h2>
                );
            }

            if (block.type === "quote") {
                return (
                    <figure
                        className="border-start border-3 border-dark ps-4 my-5"
                        key={`${block.type}-${index}`}
                    >
                        <blockquote className="blockquote fs-4 mb-0">
                            <p>{block.text}</p>
                        </blockquote>
                    </figure>
                );
            }

            if (block.type === "list") {
                return (
                    <ul className="mb-4 ps-4" key={`${block.type}-${index}`}>
                        {block.items.map((item) => (
                            <li className="mb-2" key={item}>
                                {item}
                            </li>
                        ))}
                    </ul>
                );
            }

            return (
                <p className="mb-4" key={`${block.type}-${index}`}>
                    {block.text}
                </p>
            );
        })}
    </div>
);

export default ArticleContent;
