import { useState } from "react";
import { FiAlertCircle, FiCheckCircle, FiInfo, FiRefreshCw, FiX } from "react-icons/fi";
import styles from "./styles.module.css";

const alertExamples = [
    {
        id: "saved",
        tone: "success",
        title: "Changes saved",
        message: "Your profile settings are up to date.",
        role: "status",
        Icon: FiCheckCircle,
    },
    {
        id: "information",
        tone: "info",
        title: "New version available",
        message: "Refresh the page when you are ready to see the latest changes.",
        role: "status",
        Icon: FiInfo,
    },
    {
        id: "attention",
        tone: "warning",
        title: "A detail needs your attention",
        message: "Add a delivery address before continuing to checkout.",
        role: "alert",
        Icon: FiAlertCircle,
    },
    {
        id: "failed",
        tone: "danger",
        title: "Payment could not be completed",
        message: "Check your payment details or choose another payment method.",
        role: "alert",
        Icon: FiAlertCircle,
    },
];

const Alerts = () => {
    const [visibleAlerts, setVisibleAlerts] = useState(alertExamples);

    const dismissAlert = (id) => {
        setVisibleAlerts((current) => current.filter((alert) => alert.id !== id));
    };

    return (
        <section className={styles.alerts} id="alerts" aria-labelledby="alerts-title">
            <header className={styles.heading}>
                <div>
                    <p className={styles.eyebrow}>03 / Alerts</p>
                    <h2 id="alerts-title">Make important messages easy to notice.</h2>
                    <p>Use a clear title, plain language, and a next step when one is needed. Dismiss a message only when it is safe to do so.</p>
                </div>
                <button className="btn btn-outline-dark" onClick={() => setVisibleAlerts(alertExamples)} type="button">
                    <FiRefreshCw aria-hidden="true" /> Restore examples
                </button>
            </header>

            <div className={styles.layout}>
                <div className={styles.alertList}>
                    {visibleAlerts.length > 0 ? visibleAlerts.map(({ id, tone, title, message, role, Icon }) => (
                        <div className={`alert alert-${tone} ${styles.alert}`} key={id} role={role}>
                            <Icon className={styles.alertIcon} aria-hidden="true" />
                            <div className={styles.alertCopy}>
                                <strong>{title}</strong>
                                <span>{message}</span>
                            </div>
                            <button
                                aria-label={`Dismiss ${title} message`}
                                className={styles.dismiss}
                                onClick={() => dismissAlert(id)}
                                type="button"
                            >
                                <FiX aria-hidden="true" />
                            </button>
                        </div>
                    )) : (
                        <div className={styles.emptyState} role="status">
                            <FiCheckCircle aria-hidden="true" />
                            <p>All example messages are dismissed. Restore them to try again.</p>
                        </div>
                    )}
                </div>

                <aside className={styles.guidance}>
                    <span className={styles.kicker}>A QUICK CHECKLIST</span>
                    <h3>Write alerts people can act on.</h3>
                    <ol>
                        <li>Start with the result or issue.</li>
                        <li>Use everyday words and keep the detail brief.</li>
                        <li>Say what someone can do next when it helps.</li>
                        <li>Reserve urgent announcements for messages that need attention now.</li>
                    </ol>
                    <div className={styles.liveNote}>
                        <span className="badge text-bg-success">role="status"</span>
                        <span>For routine updates, announce the message politely to assistive technology.</span>
                    </div>
                    <div className={styles.liveNote}>
                        <span className="badge text-bg-danger">role="alert"</span>
                        <span>For urgent problems, announce the message as soon as it appears.</span>
                    </div>
                </aside>
            </div>
        </section>
    );
};

export default Alerts;
