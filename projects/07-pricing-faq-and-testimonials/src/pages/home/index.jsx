import React, { useState } from "react";
import { FiArrowUpRight, FiCheck, FiLayers, FiZap } from "react-icons/fi";
import styles from "./styles.module.css";

const plans = [
    {
        name: "Starter",
        description: "A calm place to get your team organized.",
        monthly: 0,
        yearly: 0,
        icon: FiLayers,
        features: ["Up to 3 teammates", "3 active projects", "Shared task boards", "Community support"],
        action: "Explore the basics",
    },
    {
        name: "Growth",
        description: "More room for teams building momentum.",
        monthly: 24,
        yearly: 19,
        icon: FiZap,
        featured: true,
        features: ["Unlimited teammates", "Unlimited projects", "Team workflows", "Priority email support"],
        action: "See why teams grow",
    },
    {
        name: "Scale",
        description: "Extra control for complex operations.",
        monthly: 64,
        yearly: 52,
        icon: FiLayers,
        features: ["Everything in Growth", "Advanced permissions", "Workspace insights", "Dedicated onboarding"],
        action: "Review common questions",
    },
];

const Home = () => (
    <section id="pricing" className={styles.home} aria-labelledby="home-title">
        <PricingContent />
    </section>
);

const PricingContent = () => {
    const [annual, setAnnual] = useState(false);

    return (
        <div className={`${styles.pricingContainer} container-fluid`}>
            <div className={styles.headingRow}>
                <div>
                    <p className={styles.eyebrow}>Plans that grow with your team</p>
                    <h1 id="home-title">Good work starts with a clear plan.</h1>
                    <p className={styles.intro}>Every plan gives your team a thoughtful place to make progress.</p>
                </div>
                <div className={styles.billingBlock}>
                    <div className={styles.billingToggle} role="group" aria-label="Choose billing period">
                        <button type="button" className={!annual ? styles.billingActive : ""} aria-pressed={!annual} onClick={() => setAnnual(false)}>Monthly</button>
                        <button type="button" className={annual ? styles.billingActive : ""} aria-pressed={annual} onClick={() => setAnnual(true)}>Yearly</button>
                    </div>
                    <span className={styles.savingNote}>{annual ? "You save 20%" : "Save 20% yearly"}</span>
                </div>
            </div>
            <div className={`${styles.planGrid} row g-3 g-xl-4`}>
                {plans.map((plan) => {
                    const Icon = plan.icon;
                    const price = annual ? plan.yearly : plan.monthly;
                    return (
                        <div className="col-12 col-md-4" key={plan.name}>
                            <article className={`${styles.planCard} ${plan.featured ? styles.featuredCard : ""}`}>
                                {plan.featured && <span className={styles.popularTag}>Most chosen</span>}
                                <div className={styles.planIcon}><Icon aria-hidden="true" /></div>
                                <h2>{plan.name}</h2>
                                <p className={styles.planDescription}>{plan.description}</p>
                                <div className={styles.priceLine}>
                                    <span className={styles.currency}>$</span>
                                    <span className={styles.price}>{price}</span>
                                    <span className={styles.perMonth}>/ person / month</span>
                                </div>
                                <p className={styles.billingCaption}>{annual ? "Billed yearly" : "Billed monthly"}</p>
                                <a className={styles.planAction} href="#faq">
                                    {plan.action} <FiArrowUpRight aria-hidden="true" />
                                </a>
                                <ul className={styles.featureList} aria-label={`${plan.name} plan includes`}>
                                    {plan.features.map((feature) => (
                                        <li key={feature}><FiCheck aria-hidden="true" /> <span>{feature}</span></li>
                                    ))}
                                </ul>
                            </article>
                        </div>
                    );
                })}
            </div>
            <p className={styles.pricingFootnote}>No setup fee. Change your plan whenever your work changes.</p>
        </div>
    );
};

export default Home;
