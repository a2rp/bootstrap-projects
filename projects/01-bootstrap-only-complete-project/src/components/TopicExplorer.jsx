import { useEffect, useRef } from "react";
import { NavLink, useParams } from "react-router-dom";
import { topicGroups } from "../data/topics.js";
import TopicPage from "./TopicPage.jsx";

const TopicExplorer = ({ groupSlug }) => {
    const { topic: topicSlug } = useParams();
    const sidebarNavRef = useRef(null);
    const activeTopicRef = useRef(null);
    const group = topicGroups.find((item) => item.slug === groupSlug);
    const selectedTopic = topicSlug
        ? group?.topics.find((item) => item.slug === topicSlug)
        : group?.topics[0];

    useEffect(() => {
        const nav = sidebarNavRef.current;
        const activeTopic = activeTopicRef.current;
        if (!nav || !activeTopic) return;

        const navRect = nav.getBoundingClientRect();
        const topicRect = activeTopic.getBoundingClientRect();
        const centeredTop =
            nav.scrollTop +
            topicRect.top -
            navRect.top -
            nav.clientTop -
            (nav.clientHeight - activeTopic.clientHeight) / 2;
        nav.scrollTo({ top: centeredTop, behavior: "smooth" });
    }, [groupSlug, selectedTopic?.slug]);

    if (!group) return null;

    return (
        <main className="container-fluid px-3 px-lg-4 py-3 py-lg-4">
            <div className="row g-3 g-xl-4 align-items-start">
                <aside
                    className="col-12 col-lg-3 col-xl-2"
                    aria-label={`${group.title} topic navigation`}
                >
                    <div
                        className="card sticky-lg-top overflow-hidden"
                        style={{ top: "6rem", maxHeight: "calc(100vh - 7rem)" }}
                    >
                        <div className="card-header bg-body py-3">
                            <h2 className="h6 fw-bold mb-1">{group.title}</h2>
                            <p className="small text-secondary mb-0">
                                {group.topics.length} Bootstrap topics
                            </p>
                        </div>
                        <nav
                            className="list-group list-group-flush flex-grow-1 overflow-auto"
                            aria-label={`${group.title} examples`}
                            ref={sidebarNavRef}
                        >
                            {group.topics.map((topic, index) => (
                                <NavLink
                                    aria-current={
                                        topic.slug === selectedTopic?.slug ? "page" : undefined
                                    }
                                    className={({ isActive }) =>
                                        `list-group-item list-group-item-action py-2 px-3 ${isActive || (!topicSlug && index === 0) ? "active" : ""}`
                                    }
                                    key={topic.slug}
                                    ref={topic.slug === selectedTopic?.slug ? activeTopicRef : null}
                                    to={`/${group.slug}/${topic.slug}`}
                                >
                                    <span className="d-block fw-semibold small">{topic.title}</span>
                                    <span
                                        className={`d-block text-truncate ${topic.slug === selectedTopic?.slug ? "small text-white-50" : "small text-secondary"}`}
                                    >
                                        {topic.description}
                                    </span>
                                </NavLink>
                            ))}
                        </nav>
                    </div>
                </aside>
                <section
                    className="col-12 col-lg-9 col-xl-10"
                    aria-live="polite"
                    aria-atomic="true"
                >
                    <div className="card shadow-sm">
                        <div className="card-body p-3 p-md-4 p-xl-5">
                            {selectedTopic ? (
                                <TopicPage topic={selectedTopic} group={group} />
                            ) : (
                                <div className="alert alert-warning mb-0" role="alert">
                                    <h1 className="h5">Topic not found</h1>
                                    <p className="mb-0">
                                        Choose a valid {group.title.toLowerCase()} topic from the
                                        list.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
};

export default TopicExplorer;
