import { LuArrowDown, LuArrowUpRight } from "react-icons/lu";
import photos from "../../data/photos";
import styles from "./styles.module.css";

const Home = () => {
    return (
        <section className={styles.section} id="home" aria-labelledby="home-title">
            <div className={styles.content}>
                <div className={styles.copy}>
                    <p className={styles.eyebrow}>A small visual archive <span>01 / 08</span></p>
                    <h1 id="home-title">Find beauty in the <em>everyday.</em></h1>
                    <p className={styles.lead}>
                        A responsive photo collection for landscapes, thoughtful spaces,
                        and the little details that make us look twice.
                    </p>
                    <a className={styles.explore} href="#gallery">
                        Explore the collection <LuArrowDown aria-hidden="true" />
                    </a>
                    <p className={styles.note}>A responsive grid photo gallery</p>
                </div>
                <div className={styles.visual} aria-label="A preview of the photo collection">
                    <figure className={styles.mainImage}>
                        <img src={photos[0].image} alt={photos[0].alt} fetchPriority="high" />
                        <figcaption>
                            <span>{photos[0].title}</span>
                            <span>{photos[0].location}</span>
                        </figcaption>
                    </figure>
                    <figure className={styles.smallImage}>
                        <img src={photos[1].image} alt={photos[1].alt} />
                    </figure>
                    <div className={styles.imageLabel}>
                        <span>Curated collection</span>
                        <LuArrowUpRight aria-hidden="true" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Home;
