const siteData = {
    brand: "Saffron & Ember",
    tagline: "A flame-led Indian kitchen in Bengaluru",
    description:
        "Seasonal Indian plates, charcoal-grilled favourites, and warm evenings around the table.",
    navigation: [
        { label: "Our story", href: "#story" },
        { label: "Menu", href: "#menu" },
        { label: "Gallery", href: "#gallery" },
        { label: "Visit", href: "#visit" },
    ],
    hero: {
        eyebrow: "A little fire. A lot of flavour.",
        title: "Good food brings us closer.",
        description:
            "Gather for bright seasonal cooking, slow-roasted spices, and plates made for sharing.",
        primaryAction: { label: "Explore the menu", href: "#menu" },
        secondaryAction: { label: "Reserve a table", modalTarget: "#reservation-modal" },
    },
    venue: {
        name: "Saffron & Ember, sample venue",
        address: ["12 Sample Lane", "Indiranagar, Bengaluru 560038", "Karnataka, India"],
        mapUrl: "https://maps.google.com/?q=Indiranagar+Bengaluru",
        phoneDisplay: "+91 80 0000 0000",
        phoneHref: "+918000000000",
        email: "hello@saffronandember.example",
    },
    openingHours: [
        { days: "Monday to Thursday", hours: "12:00 pm to 10:00 pm" },
        { days: "Friday to Sunday", hours: "12:00 pm to 11:00 pm" },
    ],
    demoNotice:
        "Restaurant details are sample content for a frontend demo. Reservations are not sent to a restaurant.",
    footer: {
        copyright: "Saffron & Ember",
        note: "A sample restaurant concept made with React and Bootstrap.",
        links: [
            { label: "Menu", href: "#menu" },
            { label: "Gallery", href: "#gallery" },
            { label: "Visit", href: "#visit" },
        ],
    },
};

export default siteData;
