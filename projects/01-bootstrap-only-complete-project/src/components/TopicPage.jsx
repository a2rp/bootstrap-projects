import { NavLink } from "react-router-dom";
import TopicDemo from "./TopicDemo.jsx";

const TopicPage = ({ topic, group }) => {
    if (!topic || !group)
        return <div className="alert alert-secondary">Choose a topic from the list.</div>;

    const index = group.topics.findIndex((item) => item.slug === topic.slug);
    const previous = group.topics[index - 1];
    const next = group.topics[index + 1];
    const docsTopicSlug = topic.slug === "cards" ? "card" : topic.slug;

    return (
        <article aria-labelledby="selected-topic-title">
            <header className="border-bottom pb-4 mb-4">
                <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
                    <span className="badge text-bg-primary">{group.title}</span>
                    <span className="text-secondary small">
                        {String(index + 1).padStart(2, "0")} /{" "}
                        {String(group.topics.length).padStart(2, "0")}
                    </span>
                </div>
                <h1 className="display-6 fw-bold mb-2" id="selected-topic-title">
                    {topic.title}
                </h1>
                <p className="lead text-secondary mb-0">{topic.description}</p>
            </header>

            <section aria-labelledby="demo-title" className="mb-4">
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                    <h2 className="h5 fw-bold mb-0" id="demo-title">
                        Live example
                    </h2>
                    <a
                        className="btn btn-sm btn-outline-secondary"
                        href={`https://getbootstrap.com/docs/5.3/${group.slug}/${docsTopicSlug}/`}
                        target="_blank"
                        rel="noreferrer"
                    >
                        Bootstrap docs <span aria-hidden="true">↗</span>
                    </a>
                </div>
                <div className="border rounded-3 bg-body p-3 p-md-4">
                    <TopicDemo topic={{ ...topic, group: group.slug }} />
                </div>
            </section>

            <aside className="alert alert-light border mb-4" aria-label="Implementation note">
                <strong className="d-block mb-1">What to notice</strong>
                <span>
                    {topic.description} The example uses Bootstrap classes and component behavior
                    directly.
                </span>
            </aside>

            <nav
                aria-label="Adjacent topics"
                className="d-flex justify-content-between gap-3 border-top pt-3"
            >
                {previous ? (
                    <NavLink
                        className="btn btn-outline-secondary text-start"
                        to={`/${group.slug}/${previous.slug}`}
                    >
                        <span className="small d-block">Previous</span>
                        {previous.title}
                    </NavLink>
                ) : (
                    <span />
                )}
                {next ? (
                    <NavLink
                        className="btn btn-outline-primary text-end ms-auto"
                        to={`/${group.slug}/${next.slug}`}
                    >
                        <span className="small d-block">Next</span>
                        {next.title}
                    </NavLink>
                ) : (
                    <span />
                )}
            </nav>
        </article>
    );
};

export default TopicPage;
