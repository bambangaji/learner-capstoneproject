import React from "react";
import { useLocation, Link } from "react-router-dom";

function ConfirmedBooking() {
  const location = useLocation();
  const booking = location.state?.booking;

  return (
    <section
      className="confirmation-section container"
      aria-live="polite"
      aria-labelledby="confirmed-heading"
    >
      <div className="confirmation-card">
        <div className="confirmation-badge" aria-hidden="true">✓</div>
        <h1 id="confirmed-heading">Booking Confirmed!</h1>
        <p>
          Thank you{booking?.fullName ? `, ${booking.fullName}` : ""}! Your table
          at Little Lemon Chicago has been reserved.
        </p>

        {booking && (
          <dl className="booking-summary">
            <div>
              <dt>Date</dt>
              <dd>{booking.date}</dd>
            </div>
            <div>
              <dt>Time</dt>
              <dd>{booking.time}</dd>
            </div>
            <div>
              <dt>Guests</dt>
              <dd>{booking.guests}</dd>
            </div>
            <div>
              <dt>Seating</dt>
              <dd>{booking.seating}</dd>
            </div>
            <div>
              <dt>Occasion</dt>
              <dd>{booking.occasion}</dd>
            </div>
          </dl>
        )}

        <Link to="/" className="btn-primary">
          Return to Homepage
        </Link>
      </div>
    </section>
  );
}

export default ConfirmedBooking;
