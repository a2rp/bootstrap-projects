import { useState } from "react";
import siteData from "../../data/siteData";

const timeOptions = ["12:00 pm", "1:00 pm", "2:00 pm", "6:00 pm", "7:00 pm", "8:00 pm", "9:00 pm"];

function getLocalDateValue() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function ReservationModal() {
    const [submitted, setSubmitted] = useState(false);

    function handleSubmit(event) {
        event.preventDefault();
        setSubmitted(true);
    }

    function handleInput() {
        if (submitted) {
            setSubmitted(false);
        }
    }

    return (
        <div
            className="modal fade"
            id="reservation-modal"
            tabIndex="-1"
            aria-labelledby="reservation-modal-title"
            aria-hidden="true"
        >
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header">
                        <div>
                            <p className="text-uppercase small fw-semibold text-secondary mb-1">
                                Join us
                            </p>
                            <h2 className="modal-title fs-4" id="reservation-modal-title">
                                Request a table
                            </h2>
                        </div>
                        <button
                            type="button"
                            className="btn-close"
                            data-bs-dismiss="modal"
                            aria-label="Close reservation form"
                        />
                    </div>
                    <form onSubmit={handleSubmit} onInput={handleInput}>
                        <div className="modal-body">
                            <p className="text-body-secondary">
                                Share your preferred details. This demo checks the form in your
                                browser only.
                            </p>
                            {submitted ? (
                                <div className="alert alert-info" role="status">
                                    Demo only: your details passed browser validation. No
                                    reservation was sent or saved.
                                </div>
                            ) : null}
                            <div className="mb-3">
                                <label className="form-label" htmlFor="reservation-name">
                                    Your name
                                </label>
                                <input
                                    className="form-control"
                                    id="reservation-name"
                                    name="name"
                                    type="text"
                                    autoComplete="name"
                                    required
                                    minLength="2"
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label" htmlFor="reservation-phone">
                                    Contact number
                                </label>
                                <input
                                    className="form-control"
                                    id="reservation-phone"
                                    name="phone"
                                    type="tel"
                                    autoComplete="tel"
                                    inputMode="tel"
                                    pattern="\+?[0-9]{7,15}"
                                    title="Enter 7 to 15 digits, with an optional leading plus sign."
                                    required
                                />
                            </div>
                            <div className="row g-3 mb-3">
                                <div className="col-sm-6">
                                    <label className="form-label" htmlFor="reservation-date">
                                        Date
                                    </label>
                                    <input
                                        className="form-control"
                                        id="reservation-date"
                                        name="date"
                                        type="date"
                                        min={getLocalDateValue()}
                                        required
                                    />
                                </div>
                                <div className="col-sm-6">
                                    <label className="form-label" htmlFor="reservation-time">
                                        Preferred time
                                    </label>
                                    <select
                                        className="form-select"
                                        id="reservation-time"
                                        name="time"
                                        defaultValue=""
                                        required
                                    >
                                        <option value="" disabled>
                                            Choose a time
                                        </option>
                                        {timeOptions.map((time) => (
                                            <option key={time} value={time}>
                                                {time}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div className="mb-3">
                                <label className="form-label" htmlFor="reservation-party-size">
                                    Party size
                                </label>
                                <select
                                    className="form-select"
                                    id="reservation-party-size"
                                    name="partySize"
                                    defaultValue=""
                                    required
                                >
                                    <option value="" disabled>
                                        Choose the number of guests
                                    </option>
                                    {Array.from({ length: 12 }, (_, index) => index + 1).map(
                                        (size) => (
                                            <option key={size} value={size}>
                                                {size} {size === 1 ? "guest" : "guests"}
                                            </option>
                                        ),
                                    )}
                                </select>
                            </div>
                            <div className="alert alert-warning small mb-0" role="note">
                                {siteData.demoNotice}
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button
                                type="button"
                                className="btn btn-secondary"
                                data-bs-dismiss="modal"
                            >
                                Close
                            </button>
                            <button type="submit" className="btn btn-danger">
                                Check details
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default ReservationModal;
