import React from "react";
import BookingForm from "./BookingForm";

function BookingPage({ availableTimes, dispatch, submitForm }) {
  return (
    <section className="booking-section container" aria-labelledby="booking-heading">
      <div className="booking-header">
        <h1 id="booking-heading">Reserve a Table</h1>
        <p>
          Select your preferred date, dining time, party size, and occasion to
          secure your reservation at Little Lemon Chicago.
        </p>
      </div>
      <BookingForm
        availableTimes={availableTimes}
        dispatch={dispatch}
        submitForm={submitForm}
      />
    </section>
  );
}

export default BookingPage;
