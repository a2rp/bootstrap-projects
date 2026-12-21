import { useState } from "react";
import { siteData } from "../data/siteData.js";

export default function SettingsPage() {
    const [emailAlerts, setEmailAlerts] = useState(true);
    const [weeklySummary, setWeeklySummary] = useState(false);
    const [saved, setSaved] = useState(false);

    const changePreference = (setter) => (event) => {
        setter(event.target.checked);
        setSaved(false);
    };

    return (
        <>
            <header className="mb-4">
                <div className="small text-secondary mb-2">WORKSPACE</div>
                <h1 className="h2 fw-bold mb-2">Settings</h1>
                <p className="text-secondary mb-0">
                    Review the sample workspace profile and notification preferences.
                </p>
            </header>
            <div className="alert alert-primary d-flex align-items-center gap-2 small" role="note">
                <i className="bi bi-info-circle-fill" aria-hidden="true" />
                <span>
                    These preferences are an interface demo and are not saved to an account.
                </span>
            </div>
            <div className="row g-4">
                <div className="col-12 col-xl-5">
                    <section
                        className="card border-0 shadow-sm rounded-4 h-100"
                        aria-labelledby="profile-settings-title"
                    >
                        <div className="card-body p-4">
                            <h2 id="profile-settings-title" className="h5 fw-bold mb-4">
                                Workspace profile
                            </h2>
                            <div className="d-flex align-items-center gap-3 mb-4">
                                <img
                                    src={siteData.profile.image}
                                    alt=""
                                    width="96"
                                    height="64"
                                    className="rounded-2 object-fit-contain"
                                />
                                <div>
                                    <div className="fw-semibold">{siteData.profile.name}</div>
                                    <div className="small text-secondary">
                                        {siteData.profile.role}
                                    </div>
                                </div>
                            </div>
                            <dl className="row mb-0 small">
                                <dt className="col-5 text-secondary py-2">Workspace</dt>
                                <dd className="col-7 py-2 mb-0">{siteData.name} Admin</dd>
                                <dt className="col-5 text-secondary py-2">Account type</dt>
                                <dd className="col-7 py-2 mb-0">Demo administrator</dd>
                                <dt className="col-5 text-secondary py-2">Access</dt>
                                <dd className="col-7 py-2 mb-0">
                                    <span className="badge text-bg-success">Active</span>
                                </dd>
                            </dl>
                        </div>
                    </section>
                </div>
                <div className="col-12 col-xl-7">
                    <section
                        className="card border-0 shadow-sm rounded-4"
                        aria-labelledby="notification-settings-title"
                    >
                        <div className="card-body p-4">
                            <h2 id="notification-settings-title" className="h5 fw-bold mb-1">
                                Notifications
                            </h2>
                            <p className="small text-secondary mb-3">
                                Choose which sample updates you would like to see.
                            </p>
                            <div className="form-check form-switch border-bottom py-3">
                                <input
                                    id="email-alerts"
                                    className="form-check-input"
                                    type="checkbox"
                                    checked={emailAlerts}
                                    onChange={changePreference(setEmailAlerts)}
                                />
                                <label
                                    className="form-check-label fw-semibold"
                                    htmlFor="email-alerts"
                                >
                                    Important account alerts
                                </label>
                                <div className="form-text">
                                    Inventory and workspace status notices.
                                </div>
                            </div>
                            <div className="form-check form-switch py-3">
                                <input
                                    id="weekly-summary"
                                    className="form-check-input"
                                    type="checkbox"
                                    checked={weeklySummary}
                                    onChange={changePreference(setWeeklySummary)}
                                />
                                <label
                                    className="form-check-label fw-semibold"
                                    htmlFor="weekly-summary"
                                >
                                    Weekly performance summary
                                </label>
                                <div className="form-text">
                                    A digest of revenue and transaction activity.
                                </div>
                            </div>
                            <div className="d-flex align-items-center gap-3 mt-2">
                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={() => setSaved(true)}
                                >
                                    Save preferences
                                </button>
                                {saved && (
                                    <span className="small text-success" role="status">
                                        Demo preferences saved for this visit.
                                    </span>
                                )}
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </>
    );
}
