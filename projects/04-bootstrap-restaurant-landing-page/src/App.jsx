import { useCallback, useState } from "react";
import Footer from "./components/footer";
import Gallery from "./components/gallery";
import GalleryModal from "./components/galleryModal";
import HeroCarousel from "./components/heroCarousel";
import Menu from "./components/menu";
import Navigation from "./components/navigation";
import ReservationModal from "./components/reservationModal";
import Story from "./components/story";
import Testimonials from "./components/testimonials";
import VisitUs from "./components/visitUs";

function App() {
    const [selectedImage, setSelectedImage] = useState(null);
    const closeGallery = useCallback(() => setSelectedImage(null), []);

    return (
        <div className="min-vh-100 bg-body text-body">
            <a className="visually-hidden-focusable btn btn-light" href="#main-content">
                Skip to content
            </a>
            <Navigation />
            <HeroCarousel />
            <main id="main-content">
                <Story />
                <Menu />
                <Gallery onImageSelect={setSelectedImage} />
                <Testimonials />
                <VisitUs />
            </main>
            <Footer />
            <GalleryModal image={selectedImage} onClose={closeGallery} />
            <ReservationModal />
        </div>
    );
}

export default App;
