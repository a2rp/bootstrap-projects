import { NavLink } from "react-router-dom";
import { topicGroups } from "../data/topics.js";

const TopicDirectory = ({ groupSlug }) => {
    const visibleGroups = groupSlug
        ? topicGroups.filter((group) => group.slug === groupSlug)
        : topicGroups;

    return (
        <section
            className="container py-4 py-lg-5"
            id="topics"
            aria-labelledby="topic-directory-title"
        >
            <div className="mb-4">
                <p className="text-uppercase text-secondary small fw-semibold mb-2">
                    Jump straight to a demo
                </p>
                <h2 className="display-6 fw-bold mb-2" id="topic-directory-title">
                    Explore every topic
                </h2>
                <p className="text-secondary mb-0">
                    Choose a component or utility to open its full example and usage notes.
                </p>
            </div>
            <div className="row g-4">
                {visibleGroups.map((group) => (
                    <div className="col-12 col-xl-6" key={group.slug}>
                        <section
                            className="card h-100"
                            aria-labelledby={`${group.slug}-directory-title`}
                        >
                            <div className="card-header bg-white p-4">
                                <div className="d-flex justify-content-between align-items-start gap-3">
                                    <div>
                                        <h3
                                            className="h4 fw-bold mb-1"
                                            id={`${group.slug}-directory-title`}
                                        >
                                            {group.title}
                                        </h3>
                                        <p className="text-secondary mb-0">{group.description}</p>
                                    </div>
                                    <span className="badge text-bg-dark rounded-pill">
                                        {group.topics.length}
                                    </span>
                                </div>
                            </div>
                            <nav
                                className="list-group list-group-flush"
                                aria-label={`${group.title} topics`}
                            >
                                {group.topics.map((topic) => (
                                    <NavLink
                                        className="list-group-item list-group-item-action d-flex justify-content-between align-items-center gap-3 px-4 py-3"
                                        key={topic.slug}
                                        to={`/${group.slug}/${topic.slug}`}
                                    >
                                        <span>
                                            <span className="d-block fw-semibold">
                                                {topic.title}
                                            </span>
                                            <span className="small text-secondary">
                                                {topic.description}
                                            </span>
                                        </span>
                                        <span aria-hidden="true">→</span>
                                    </NavLink>
                                ))}
                            </nav>
                        </section>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default TopicDirectory;
