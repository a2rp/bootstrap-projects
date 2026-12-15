import { NavLink, useParams } from "react-router-dom";
import { findTopic, topicGroups } from "../data/topics.js";
import TopicDemo from "./TopicDemo.jsx";

const TopicPage = () => {
    const { group: groupSlug, topic: topicSlug } = useParams();
    const topic = findTopic(groupSlug, topicSlug);

    if (!topic) {
        return (
            <main className="container py-5">
                <div className="alert alert-warning" role="alert">
                    That Bootstrap topic was not found. <NavLink to="/">Browse the full topic directory.</NavLink>
                </div>
            </main>
        );
    }

    const group = topicGroups.find((item) => item.slug === groupSlug);
    const siblings = group.topics;
    const topicIndex = siblings.findIndex((item) => item.slug === topicSlug);
    const previousTopic = siblings[topicIndex - 1];
    const nextTopic = siblings[topicIndex + 1];
    const docsTopicSlug = topic.slug === "cards" ? "card" : topic.slug;
    const docsUrl = `https://getbootstrap.com/docs/5.3/${groupSlug}/${docsTopicSlug}/`;

    return (
        <main className="container py-4 py-lg-5">
            <nav aria-label="breadcrumb" className="mb-4">
                <ol className="breadcrumb">
                    <li className="breadcrumb-item"><NavLink to="/">Home</NavLink></li>
                    <li className="breadcrumb-item"><NavLink to={`/${groupSlug}`}>{group.title}</NavLink></li>
                    <li className="breadcrumb-item active" aria-current="page">{topic.title}</li>
                </ol>
            </nav>

            <header className="mb-4 mb-lg-5">
                <span className="badge rounded-pill text-bg-primary mb-3">{group.title}</span>
                <h1 className="display-5 fw-bold" id="topic-title">{topic.title}</h1>
                <p className="lead text-secondary" style={{ maxWidth: "52rem" }}>{topic.description}</p>
                <a className="btn btn-outline-dark btn-sm" href={docsUrl} target="_blank" rel="noreferrer">Official documentation ↗</a>
            </header>
            <div className="row g-4 align-items-start">
                <div className="col-lg-8">
                    <section className="card shadow-sm" aria-labelledby="demo-title">
                        <div className="card-header bg-white py-3">
                            <div className="d-flex justify-content-between align-items-center gap-3">
                                <h2 className="h6 fw-bold mb-0" id="demo-title">Working example</h2>
                                <span className="badge text-bg-success">Interactive</span>
                            </div>
                        </div>
                        <div className="card-body p-3 p-md-4">
                            <TopicDemo topic={topic} />
                        </div>
                    </section>
                </div>
                <div className="col-lg-4">
                    <section className="alert alert-light border mb-0" aria-label="Implementation notes">
                        <h2 className="h6 fw-bold">How to use it</h2>
                        <p>This example uses Bootstrap 5.3 classes and its bundled JavaScript behavior where the component requires interaction.</p>
                        <p className="mb-2">Add the shown Bootstrap pattern to a meaningful place in your page, keep the control label clear, and preserve the matching accessibility attributes.</p>
                        <p className="mb-0">Topic route: <code>/{topic.group}/{topic.slug}</code></p>
                    </section>
                </div>
            </div>

            <nav className="d-flex justify-content-between gap-3 border-top mt-5 pt-4" aria-label="Topic navigation">
                {previousTopic ? <NavLink className="btn btn-outline-secondary" to={`/${groupSlug}/${previousTopic.slug}`}>← {previousTopic.title}</NavLink> : <span />}
                {nextTopic ? <NavLink className="btn btn-outline-dark ms-auto" to={`/${groupSlug}/${nextTopic.slug}`}>{nextTopic.title} →</NavLink> : <NavLink className="btn btn-outline-dark ms-auto" to={`/${groupSlug}`}>Back to {group.title} →</NavLink>}
            </nav>
        </main>
    );
};

export default TopicPage;
