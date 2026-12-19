const pricingData = {
    billing: {
        annualDiscount: 25,
        monthlyLabel: "Monthly",
        yearlyLabel: "Yearly",
        yearlyNote: "Save 25%",
    },
    plans: [
        {
            id: "starter",
            name: "Starter",
            description: "A focused place to organize your own work.",
            monthlyPrice: 0,
            yearlyPrice: 0,
            billingNote: "Free forever",
            popular: false,
            ctaLabel: "Start with Starter",
            features: [
                "1 member",
                "3 active projects",
                "Core project boards",
                "Community support",
            ],
        },
        {
            id: "pro",
            name: "Pro",
            description: "More room for teams coordinating work every day.",
            monthlyPrice: 12,
            yearlyPrice: 9,
            billingNote: "per member, per month",
            popular: true,
            ctaLabel: "Choose Pro",
            features: [
                "Unlimited members and projects",
                "Shared boards and all templates",
                "50 automation rules per workspace",
                "Core integrations and reports",
                "Email support",
            ],
        },
        {
            id: "business",
            name: "Business",
            description: "Advanced visibility and control for growing teams.",
            monthlyPrice: 24,
            yearlyPrice: 18,
            billingNote: "per member, per month",
            popular: false,
            ctaLabel: "Choose Business",
            features: [
                "Everything in Pro",
                "Unlimited automation rules",
                "Advanced roles and permissions",
                "All integrations and reporting",
                "Priority support",
            ],
        },
    ],
    comparisonFeatures: [
        { name: "Members", values: ["1", "Unlimited", "Unlimited"] },
        { name: "Active projects", values: ["3", "Unlimited", "Unlimited"] },
        { name: "Project boards", values: ["Core", "All boards", "All boards"] },
        { name: "Templates", values: ["Basic", "All templates", "All templates"] },
        { name: "Automation rules", values: ["Not included", "50 per workspace", "Unlimited"] },
        { name: "Integrations", values: ["Not included", "Core", "All integrations"] },
        { name: "Reports", values: ["Basic", "Advanced", "Advanced"] },
        { name: "Roles and permissions", values: ["Not included", "Not included", "Advanced"] },
        { name: "Support", values: ["Community", "Email", "Priority"] },
    ],
    faqs: [
        {
            question: "Can I start without a paid plan?",
            answer:
                "Yes. The sample Starter plan is free and is designed to demonstrate the core workspace experience.",
        },
        {
            question: "How does yearly billing work?",
            answer:
                "The yearly price shows the effective monthly rate when a member is billed for twelve months upfront. The sample paid plans are 25% lower than their monthly rates.",
        },
        {
            question: "Can I change plans later?",
            answer:
                "The page demonstrates plan options only. A real subscription system would let an account owner change plans from billing settings.",
        },
        {
            question: "Are prices shown per person or per team?",
            answer:
                "Paid plan prices are sample rates per member, per month. The Starter plan is free for one member.",
        },
        {
            question: "Does choosing a plan start a subscription?",
            answer:
                "No. This is a frontend demonstration. The buttons do not create accounts, collect payment details, or start a subscription.",
        },
        {
            question: "Can I compare plan features before choosing?",
            answer:
                "Yes. Use the comparison table below the plan cards to review the included features side by side.",
        },
    ],
};

export default pricingData;
