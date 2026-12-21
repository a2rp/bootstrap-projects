import styles from "./App.styles.module.css";
import { onboardingSteps } from "./data/onboardingData.js";
import { siteData } from "./data/siteData.js";
import useOnboardingForm from "./hooks/useOnboardingForm.js";
import AccountStep from "./components/accountStep/index.jsx";
import CompletionMessage from "./components/completionMessage/index.jsx";
import Footer from "./components/footer/index.jsx";
import PreferencesStep from "./components/preferencesStep/index.jsx";
import ProgressIndicator from "./components/progressIndicator/index.jsx";
import ProfileStep from "./components/profileStep/index.jsx";
import ReviewStep from "./components/reviewStep/index.jsx";
import SectionHeading from "./components/sectionHeading/index.jsx";
import StepNavigation from "./components/stepNavigation/index.jsx";

function App() {
    const form = useOnboardingForm();
    const activeStep = onboardingSteps[form.currentStep];

    function renderStep() {
        if (form.currentStep === 0) {
            return (
                <AccountStep
                    values={form.values}
                    errors={form.errors}
                    onChange={form.updateField}
                />
            );
        }
        if (form.currentStep === 1) {
            return (
                <ProfileStep
                    values={form.values}
                    errors={form.errors}
                    onChange={form.updateField}
                />
            );
        }
        if (form.currentStep === 2) {
            return (
                <PreferencesStep
                    values={form.values}
                    errors={form.errors}
                    onToggleGoal={form.toggleGoal}
                    onChange={form.updateField}
                />
            );
        }
        return <ReviewStep values={form.values} onEdit={form.goToStep} />;
    }

    return (
        <div className="min-vh-100 d-flex flex-column bg-body-tertiary">
            <div className="bg-dark text-white text-center py-2 px-3 small">
                <i className="bi bi-stars text-warning me-2" aria-hidden="true" />
                {siteData.announcement}
            </div>

            <nav
                className="navbar navbar-expand-md bg-body border-bottom sticky-top"
                aria-label="Main navigation"
            >
                <div className="container">
                    <a
                        className="navbar-brand fw-bold d-flex align-items-center gap-2"
                        href="#overview"
                    >
                        <span
                            className={`${styles.brandMark} rounded-3 bg-primary text-white d-inline-flex align-items-center justify-content-center`}
                        >
                            <i className="bi bi-compass-fill" aria-hidden="true" />
                        </span>
                        {siteData.name}
                    </a>
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#onboarding-navigation"
                        aria-controls="onboarding-navigation"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon" />
                    </button>
                    <div className="collapse navbar-collapse" id="onboarding-navigation">
                        <div className="navbar-nav ms-auto align-items-md-center gap-md-2 py-2 py-md-0">
                            {siteData.navigation.map((item) => (
                                <a
                                    className="nav-link"
                                    href={item.href}
                                    data-bs-toggle="collapse"
                                    data-bs-target="#onboarding-navigation"
                                    key={item.href}
                                >
                                    {item.label}
                                </a>
                            ))}
                            <a
                                className="btn btn-primary btn-sm ms-md-2"
                                href="#onboarding"
                                data-bs-toggle="collapse"
                                data-bs-target="#onboarding-navigation"
                            >
                                {siteData.actions.start}
                            </a>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="flex-grow-1">
                <section className="container py-5" id="overview" aria-labelledby="page-title">
                    <div className="row align-items-center gy-4">
                        <div className="col-lg-7">
                            <p className="small text-primary fw-semibold text-uppercase mb-2">
                                A calmer first step
                            </p>
                            <h1 className="display-5 fw-bold mb-3" id="page-title">
                                Start with a little direction.
                            </h1>
                            <p className={`${styles.introCopy} lead text-body-secondary mb-4`}>
                                A good workspace starts by understanding the people and priorities
                                behind it. Take a few guided steps, then review everything in one
                                place.
                            </p>
                            <a className="btn btn-primary btn-lg" href="#onboarding">
                                {siteData.actions.start}
                                <i className="bi bi-arrow-down-right ms-2" aria-hidden="true" />
                            </a>
                            <span className="small text-body-secondary ms-3 d-inline-block mt-3 mt-sm-0">
                                <i className="bi bi-clock me-1" aria-hidden="true" />
                                About 2 minutes
                            </span>
                        </div>
                        <div className="col-lg-5">
                            <div className="card border-0 shadow-sm rounded-4">
                                <div className="card-body p-4">
                                    <div className="d-flex align-items-start gap-3 mb-3">
                                        <span className="rounded-3 bg-primary-subtle text-primary p-3">
                                            <i
                                                className="bi bi-signpost-split fs-4"
                                                aria-hidden="true"
                                            />
                                        </span>
                                        <div>
                                            <h2 className="h5 fw-bold mb-1">
                                                A clear path through setup
                                            </h2>
                                            <p className="small text-body-secondary mb-0">
                                                Four focused steps, with your choices visible before
                                                you finish.
                                            </p>
                                        </div>
                                    </div>
                                    <ul className="list-unstyled d-grid gap-3 mb-0">
                                        <li className="d-flex gap-2">
                                            <i
                                                className="bi bi-check-circle text-success"
                                                aria-hidden="true"
                                            />
                                            <span className="small">
                                                Move forward and back without losing your entries
                                            </span>
                                        </li>
                                        <li className="d-flex gap-2">
                                            <i
                                                className="bi bi-check-circle text-success"
                                                aria-hidden="true"
                                            />
                                            <span className="small">
                                                Get helpful validation before each next step
                                            </span>
                                        </li>
                                        <li className="d-flex gap-2">
                                            <i
                                                className="bi bi-check-circle text-success"
                                                aria-hidden="true"
                                            />
                                            <span className="small">
                                                Review or edit details before the demo finishes
                                            </span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section
                    className="container pb-5"
                    id="onboarding"
                    aria-labelledby="onboarding-title"
                >
                    <div className="row justify-content-center">
                        <div className="col-lg-9 col-xl-8">
                            <div className="card border-0 shadow-sm rounded-4">
                                <div className="card-body p-4 p-md-5">
                                    {form.isComplete ? (
                                        <CompletionMessage onRestart={form.restart} />
                                    ) : (
                                        <>
                                            <div className="d-flex justify-content-between align-items-start gap-3 mb-4">
                                                <div>
                                                    <p className="small fw-semibold text-primary text-uppercase mb-2">
                                                        Your guided setup
                                                    </p>
                                                    <h2
                                                        className="h3 fw-bold mb-1"
                                                        id="onboarding-title"
                                                    >
                                                        Let’s get you started
                                                    </h2>
                                                    <p className="text-body-secondary mb-0">
                                                        Share a few details to shape your sample
                                                        workspace.
                                                    </p>
                                                </div>
                                                <span className="badge rounded-pill text-bg-light border d-none d-sm-inline-flex align-items-center gap-2">
                                                    <i className="bi bi-lock" aria-hidden="true" />
                                                    Demo only
                                                </span>
                                            </div>

                                            <ProgressIndicator
                                                steps={onboardingSteps}
                                                currentStep={form.currentStep}
                                            />
                                            <SectionHeading
                                                eyebrow={`Step ${String(form.currentStep + 1).padStart(2, "0")}`}
                                                title={activeStep.label}
                                                description={activeStep.description}
                                            />
                                            <div key={activeStep.id}>{renderStep()}</div>
                                            <StepNavigation
                                                currentStep={form.currentStep}
                                                onBack={form.previousStep}
                                                onContinue={form.nextStep}
                                                onComplete={form.completeDemo}
                                            />
                                        </>
                                    )}
                                </div>
                            </div>
                            <p className="text-center small text-body-secondary mt-3 mb-0">
                                <i className="bi bi-shield-check me-1" aria-hidden="true" />
                                Your entries stay in this page and are cleared when you leave or
                                refresh.
                            </p>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}

export default App;
