# Little Lemon Table Booking Web Application

A responsive React web application built for the Meta Front-End Developer Capstone project. The app allows guests to check real-time table availability and reserve a table at Little Lemon Chicago.

## Features
- **Responsive UX/UI:** Styled with Little Lemon's brand palette (`#495E57`, `#F4CE14`, `#EDEFEE`) and typography (`Markazi Text` & `Karla`).
- **Dynamic Time Slots:** Uses `useReducer` and `fetchAPI` to update available reservation slots whenever the selected date changes.
- **Form Validation & Edge-Case Handling:** Enforces HTML5 constraints (`min`, `max`, `required`), real-time inline error alerts, and disabled submit protection until inputs are valid.
- **Accessibility & Semantics:** Built with semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), linked form `<label>` tags, and ARIA attributes.
- **Unit Testing:** Includes Jest and React Testing Library coverage for component rendering, reducer functions, and form validation.

## Setup & Local Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/<your-username>/little-lemon-capstone.git
   cd little-lemon-capstone
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Run unit tests:**
   ```bash
   npm test
   ```
