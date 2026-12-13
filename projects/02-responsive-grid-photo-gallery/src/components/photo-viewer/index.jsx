import { useEffect, useRef } from "react";
import { LuArrowLeft, LuArrowRight, LuX } from "react-icons/lu";
import styles from "./styles.module.css";

const PhotoViewer = ({ photo, onClose, onPrevious, onNext }) => {
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (dialog && !dialog.open) dialog.showModal();

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                event.preventDefault();
                onClose();
            }
            if (event.key === "ArrowLeft") onPrevious();
            if (event.key === "ArrowRight") onNext();
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            if (dialog?.open) dialog.close();
        };
    }, [onClose, onNext, onPrevious]);

    return (
        <dialog
            className={styles.dialog}
            ref={dialogRef}
            aria-labelledby="viewer-title"
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
            onClick={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <div className={styles.viewer}>
                <button className={styles.close} type="button" aria-label="Close photo viewer" onClick={onClose}>
                    <LuX aria-hidden="true" />
                </button>
                <img className={styles.photo} src={photo.image} alt={photo.alt} />
                <div className={styles.caption}>
                    <div>
                        <p>{photo.category} / {photo.location}</p>
                        <h2 id="viewer-title">{photo.title}</h2>
                    </div>
                    <div className={styles.controls}>
                        <button type="button" aria-label="Previous photo" onClick={onPrevious}>
                            <LuArrowLeft aria-hidden="true" />
                        </button>
                        <button type="button" aria-label="Next photo" onClick={onNext}>
                            <LuArrowRight aria-hidden="true" />
                        </button>
                    </div>
                </div>
            </div>
        </dialog>
    );
};

export default PhotoViewer;
