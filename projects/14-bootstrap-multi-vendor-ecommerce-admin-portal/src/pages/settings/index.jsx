import { useState } from "react";
import PageHeader from "../../components/pageHeader/index.jsx";
import { siteData } from "../../data/siteData.js";
import { useLocalStorage } from "../../hooks/useLocalStorage.js";

const defaultSettings = {
    workspaceName: "Marketlane Marketplace",
    email: "admin@marketlane.example.test",
    timezone: "America/Los_Angeles",
    orderAlerts: true,
    stockAlerts: true,
    vendorUpdates: false,
    weeklyDigest: true,
};

export default function Settings() {
    const [storedSettings, setSettings] = useLocalStorage("marketlane-settings", defaultSettings);
    const settings =
        storedSettings && typeof storedSettings === "object" && !Array.isArray(storedSettings)
            ? { ...defaultSettings, ...storedSettings }
            : defaultSettings;
    const [saved, setSaved] = useState(false);
    const update = (event) => {
        const { name, type, checked, value } = event.target;
        setSettings((current) => ({
            ...defaultSettings,
            ...(current && typeof current === "object" ? current : {}),
            [name]: type === "checkbox" ? checked : value,
        }));
        setSaved(false);
    };
    const submit = (event) => {
        event.preventDefault();
        setSaved(true);
    };

    return (
        <div className="page-wrap">
            <PageHeader
                eyebrow="Workspace preferences"
                title="Settings"
                description="Configure this local demo workspace and its notification preferences."
            />
            <div className="alert alert-primary d-flex gap-2 mb-4" role="note">
                <i className="bi bi-info-circle mt-1" aria-hidden="true" />
                <span>
                    These settings are stored in this browser only. They do not change a real vendor
                    account or marketplace.
                </span>
            </div>
            {saved && (
                <div className="alert alert-success" role="status">
                    <i className="bi bi-check-circle me-2" aria-hidden="true" />
                    Demo preferences saved in this browser.
                </div>
            )}
            <form onSubmit={submit}>
                <div className="row g-3 g-xl-4">
                    <div className="col-xl-7">
                        <section
                            className="dashboard-card p-3 p-xl-4 h-100"
                            aria-labelledby="workspace-settings-title"
                        >
                            <div className="d-flex align-items-center gap-3 mb-4">
                                <img
                                    src="/logo.png"
                                    width="48"
                                    height="48"
                                    alt=""
                                    className="rounded-3 object-fit-contain"
                                />
                                <div>
                                    <h2 id="workspace-settings-title" className="h5 fw-bold mb-1">
                                        Workspace profile
                                    </h2>
                                    <p className="small text-body-secondary mb-0">
                                        Basic details for this demo organization
                                    </p>
                                </div>
                            </div>
                            <div className="mb-3">
                                <label className="form-label fw-semibold" htmlFor="workspace-name">
                                    Workspace name
                                </label>
                                <input
                                    id="workspace-name"
                                    className="form-control"
                                    name="workspaceName"
                                    value={settings.workspaceName}
                                    onChange={update}
                                    required
                                    maxLength="70"
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label fw-semibold" htmlFor="admin-email">
                                    Administrator email
                                </label>
                                <input
                                    id="admin-email"
                                    className="form-control"
                                    name="email"
                                    type="email"
                                    value={settings.email}
                                    onChange={update}
                                    required
                                />
                            </div>
                            <div>
                                <label
                                    className="form-label fw-semibold"
                                    htmlFor="workspace-timezone"
                                >
                                    Reporting timezone
                                </label>
                                <select
                                    id="workspace-timezone"
                                    className="form-select"
                                    name="timezone"
                                    value={settings.timezone}
                                    onChange={update}
                                >
                                    <option value="America/Los_Angeles">
                                        Pacific Time (UTC−08:00)
                                    </option>
                                    <option value="America/Chicago">
                                        Central Time (UTC−06:00)
                                    </option>
                                    <option value="America/New_York">
                                        Eastern Time (UTC−05:00)
                                    </option>
                                    <option value="Asia/Kolkata">
                                        India Standard Time (UTC+05:30)
                                    </option>
                                </select>
                                <div className="form-text">
                                    Timezone selection is a visual demo preference.
                                </div>
                            </div>
                        </section>
                    </div>
                    <div className="col-xl-5">
                        <section
                            className="dashboard-card p-3 p-xl-4 h-100"
                            aria-labelledby="notification-settings-title"
                        >
                            <h2 id="notification-settings-title" className="h5 fw-bold mb-1">
                                Notifications
                            </h2>
                            <p className="small text-body-secondary mb-3">
                                Choose which demo updates appear in your workspace.
                            </p>
                            {[
                                {
                                    key: "orderAlerts",
                                    title: "Order activity",
                                    detail: "New and updated order events.",
                                },
                                {
                                    key: "stockAlerts",
                                    title: "Inventory alerts",
                                    detail: "Low-stock and unavailable products.",
                                },
                                {
                                    key: "vendorUpdates",
                                    title: "Vendor applications",
                                    detail: "Seller approval and profile changes.",
                                },
                                {
                                    key: "weeklyDigest",
                                    title: "Weekly marketplace digest",
                                    detail: "A summary of sample sales activity.",
                                },
                            ].map((item) => (
                                <div
                                    className="form-check form-switch border-top py-3 ps-5"
                                    key={item.key}
                                >
                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        role="switch"
                                        id={`setting-${item.key}`}
                                        name={item.key}
                                        checked={settings[item.key]}
                                        onChange={update}
                                    />
                                    <label
                                        className="form-check-label"
                                        htmlFor={`setting-${item.key}`}
                                    >
                                        <span className="d-block fw-semibold">{item.title}</span>
                                        <span className="d-block small text-body-secondary mt-1">
                                            {item.detail}
                                        </span>
                                    </label>
                                </div>
                            ))}
                        </section>
                    </div>
                </div>
                <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mt-4">
                    <span className="small text-body-secondary">
                        <i className="bi bi-person-circle me-1" aria-hidden="true" />
                        Signed in as {siteData.profile.name} · demo workspace
                    </span>
                    <button className="btn btn-primary" type="submit">
                        <i className="bi bi-check2 me-2" aria-hidden="true" />
                        Save demo settings
                    </button>
                </div>
            </form>
        </div>
    );
}
