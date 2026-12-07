import React, { useReducer } from "react";
import { Routes, Route, useNavigate, Link } from "react-router-dom";
import BookingPage from "./BookingPage";
import ConfirmedBooking from "./ConfirmedBooking";
import { fetchAPI, submitAPI } from "../utils/fakeAPI";

// Initializes today's available reservation slots
export const initializeTimes = () => {
  const today = new Date();
  return fetchAPI(today);
};

// Updates available slots when the user selects a new date
export const updateTimes = (state, action) => {
  switch (action.type) {
    case "UPDATE_TIMES":
      if (!action.date) return state;
      const selectedDate = new Date(`${action.date}T00:00:00`);
      return fetchAPI(selectedDate);
    default:
      return state;
  }
};

function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-text">
            <h1>Little Lemon</h1>
            <h2>Chicago</h2>
            <p>
              We are a family-owned Mediterranean restaurant, focused on
              traditional recipes served with a modern twist.
            </p>
            <Link
              to="/booking"
              className="btn-primary"
              aria-label="On Click"
            >
              Reserve a Table
            </Link>
          </div>
          <div className="hero-card" aria-hidden="true">
            <div className="hero-placeholder">
              <span>Mediterranean Cuisine</span>
              <small>Fresh • Local • Seasonal</small>
            </div>
          </div>
        </div>
      </section>

      <section id="menu" className="specials-section container">
        <div className="section-header">
          <h2>This Week&apos;s Specials</h2>
          <Link to="/booking" className="btn-primary">
            Book for Dinner
          </Link>
        </div>
        <div className="specials-grid">
          <article className="card">
            <div className="card-header">
              <h3>Greek Salad</h3>
              <span className="price">$12.99</span>
            </div>
            <p>
              Crispy lettuce, peppers, olives, and Chicago-style feta cheese,
              garnished with crunchy garlic and rosemary croutons.
            </p>
          </article>
          <article className="card">
            <div className="card-header">
              <h3>Bruschetta</h3>
              <span className="price">$5.99</span>
            </div>
            <p>
              Grilled sourdough bread smeared with garlic and seasoned with salt
              and extra-virgin olive oil.
            </p>
          </article>
          <article className="card">
            <div className="card-header">
              <h3>Lemon Dessert</h3>
              <span className="price">$5.00</span>
            </div>
            <p>
              Straight from grandma&apos;s recipe book—every last ingredient is
              sourced authentically for bright citrus balance.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}

function Main() {
  const [availableTimes, dispatch] = useReducer(
    updateTimes,
    [],
    initializeTimes
  );
  const navigate = useNavigate();

  const submitForm = (formData) => {
    const isSubmitted = submitAPI(formData);
    if (isSubmitted) {
      navigate("/confirmed", { state: { booking: formData } });
    }
  };

  return (
    <main>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/booking"
          element={
            <BookingPage
              availableTimes={availableTimes}
              dispatch={dispatch}
              submitForm={submitForm}
            />
          }
        />
        <Route path="/confirmed" element={<ConfirmedBooking />} />
      </Routes>
    </main>
  );
}

export default Main;
