export default function AnnouncementBar({ storageStatus }) {
    const isSaved = storageStatus === "saved";

    return (
        <div
            className={`alert ${isSaved ? "alert-success" : "alert-warning"} d-flex align-items-center gap-2 mb-0 rounded-0 border-0 py-2`}
            role="status"
        >
            <i
                className={`bi ${isSaved ? "bi-cloud-check" : "bi-cloud-exclamation"}`}
                aria-hidden="true"
            />
            <span>
                {isSaved
                    ? "Demo workspace · Your changes are saved in this browser."
                    : "Browser storage is unavailable · Changes may not persist after refresh."}
            </span>
        </div>
    );
}
