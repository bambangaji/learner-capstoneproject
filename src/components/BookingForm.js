import React, { useState, useEffect } from "react";

function BookingForm({ availableTimes = [], dispatch, submitForm }) {
  const todayStr = new Date().toISOString().split("T")[0];

  const [date, setDate] = useState(todayStr);
  const [time, setTime] = useState(availableTimes[0] || "17:00");
  const [guests, setGuests] = useState(2);
  const [occasion, setOccasion] = useState("Birthday");
  const [seating, setSeating] = useState("Indoor");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState({});

  // Keep selected time synchronized when availableTimes updates for a new date
  useEffect(() => {
    if (availableTimes.length > 0 && !availableTimes.includes(time)) {
      setTime(availableTimes[0]);
    }
  }, [availableTimes, time]);

  // Client-side validation rules
  const errors = {};
  if (!date) {
    errors.date = "Please choose a reservation date.";
  } else if (date < todayStr) {
    errors.date = "Reservation date cannot be in the past.";
  }

  if (!time) {
    errors.time = "Please select an available time slot.";
  }

  if (!guests || guests < 1 || guests > 10) {
    errors.guests = "Party size must be between 1 and 10 guests.";
  }

  if (!fullName.trim() || fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email.trim() || !emailRegex.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  const isFormValid = Object.keys(errors).length === 0;

  const handleDateChange = (e) => {
    const newDate = e.target.value;
    setDate(newDate);
    if (dispatch) {
      dispatch({ type: "UPDATE_TIMES", date: newDate });
    }
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({
      date: true,
      time: true,
      guests: true,
      fullName: true,
      email: true,
    });

    if (!isFormValid) return;

    submitForm({
      date,
      time,
      guests: Number(guests),
      occasion,
      seating,
      fullName: fullName.trim(),
      email: email.trim(),
    });
  };

  return (
    <form
      className="booking-form"
      onSubmit={handleSubmit}
      aria-label="Table Reservation Form"
      noValidate
    >
      <div className="form-group">
        <label htmlFor="res-date">Choose date *</label>
        <input
          type="date"
          id="res-date"
          name="date"
          min={todayStr}
          value={date}
          onChange={handleDateChange}
          onBlur={() => handleBlur("date")}
          aria-invalid={Boolean(touched.date && errors.date)}
          required
        />
        {touched.date && errors.date && (
          <span className="error-text" role="alert">
            {errors.date}
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="res-time">Choose time *</label>
        <select
          id="res-time"
          name="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          onBlur={() => handleBlur("time")}
          aria-invalid={Boolean(touched.time && errors.time)}
          required
        >
          {availableTimes.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>
        {touched.time && errors.time && (
          <span className="error-text" role="alert">
            {errors.time}
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="guests">Number of guests *</label>
        <input
          type="number"
          id="guests"
          name="guests"
          placeholder="2"
          min="1"
          max="10"
          value={guests}
          onChange={(e) => setGuests(Number(e.target.value))}
          onBlur={() => handleBlur("guests")}
          aria-invalid={Boolean(touched.guests && errors.guests)}
          required
        />
        {touched.guests && errors.guests && (
          <span className="error-text" role="alert">
            {errors.guests}
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="occasion">Occasion</label>
        <select
          id="occasion"
          name="occasion"
          value={occasion}
          onChange={(e) => setOccasion(e.target.value)}
        >
          <option value="Birthday">Birthday</option>
          <option value="Anniversary">Anniversary</option>
          <option value="Engagement">Engagement</option>
          <option value="Business">Business Dinner</option>
          <option value="Casual">Casual Dining</option>
        </select>
      </div>

      <fieldset className="form-group radio-fieldset">
        <legend>Seating preference</legend>
        <div className="radio-group">
          <label htmlFor="seating-indoor" className="radio-label">
            <input
              type="radio"
              id="seating-indoor"
              name="seating"
              value="Indoor"
              checked={seating === "Indoor"}
              onChange={(e) => setSeating(e.target.value)}
            />
            Indoor Dining
          </label>
          <label htmlFor="seating-patio" className="radio-label">
            <input
              type="radio"
              id="seating-patio"
              name="seating"
              value="Patio"
              checked={seating === "Patio"}
              onChange={(e) => setSeating(e.target.value)}
            />
            Outdoor Patio
          </label>
        </div>
      </fieldset>

      <div className="form-group">
        <label htmlFor="full-name">Full Name *</label>
        <input
          type="text"
          id="full-name"
          name="fullName"
          placeholder="e.g., Maya Lin"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          onBlur={() => handleBlur("fullName")}
          aria-invalid={Boolean(touched.fullName && errors.fullName)}
          required
        />
        {touched.fullName && errors.fullName && (
          <span className="error-text" role="alert">
            {errors.fullName}
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="email">Email Address *</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="maya@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => handleBlur("email")}
          aria-invalid={Boolean(touched.email && errors.email)}
          required
        />
        {touched.email && errors.email && (
          <span className="error-text" role="alert">
            {errors.email}
          </span>
        )}
      </div>

      <button
        type="submit"
        className="btn-primary btn-submit"
        aria-label="On Click"
        disabled={!isFormValid}
      >
        Make Your Reservation
      </button>
    </form>
  );
}

export default BookingForm;
