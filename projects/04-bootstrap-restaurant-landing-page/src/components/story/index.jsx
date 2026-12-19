import siteData from "../../data/siteData";
import SectionHeading from "../sectionHeading";

function Story() {
    return (
        <section id="story" className="container py-5" aria-label="Our story">
            <div className="row align-items-center g-4 g-lg-5">
                <div className="col-lg-6">
                    <img
                        src="/images/spiced-bowl.jpg"
                        className="img-fluid rounded-4 shadow"
                        alt="A colourful seasonal bowl finished with herbs and spice"
                        loading="lazy"
                    />
                </div>
                <div className="col-lg-6">
                    <SectionHeading
                        eyebrow="Our story"
                        title="Made for the joy of gathering."
                        description={siteData.description}
                    />
                    <p className="text-body-secondary">
                        At {siteData.brand}, our kitchen follows the seasons and lets the
                        ingredients lead. We bring together regional Indian flavours, freshly
                        ground spices, and the gentle smokiness of the charcoal fire.
                    </p>
                    <p className="text-body-secondary">
                        The menu is designed for the middle of the table. Start with a few small
                        plates, find a favourite from the grill, and leave room for something
                        sweet. Come for a quick lunch or make an evening of it with people you
                        love.
                    </p>
                    <div className="row g-3 mt-2">
                        <div className="col-sm-6">
                            <div className="h-100 border-start border-3 border-danger ps-3">
                                <h3 className="h6 fw-bold">Fire-led cooking</h3>
                                <p className="small text-body-secondary mb-0">
                                    Charcoal, slow heat, and carefully balanced spice.
                                </p>
                            </div>
                        </div>
                        <div className="col-sm-6">
                            <div className="h-100 border-start border-3 border-danger ps-3">
                                <h3 className="h6 fw-bold">A table for everyone</h3>
                                <p className="small text-body-secondary mb-0">
                                    Thoughtful options for vegetarian and plant-based diners.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Story;
