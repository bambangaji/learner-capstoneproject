import { render, screen, fireEvent } from "@testing-library/react";
import BookingForm from "./components/BookingForm";
import { initializeTimes, updateTimes } from "./components/Main";

describe("Little Lemon Table Booking Tests", () => {
  test("Renders the BookingForm static labels and submit button", () => {
    render(
      <BookingForm
        availableTimes={["17:00", "18:00"]}
        dispatch={jest.fn()}
        submitForm={jest.fn()}
      />
    );

    expect(screen.getByLabelText(/Choose date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Choose time/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Number of guests/i)).toBeInTheDocument();
    expect(screen.getByText(/Make Your Reservation/i)).toBeInTheDocument();
  });

  test("initializeTimes returns a non-empty array of available times", () => {
    const times = initializeTimes();
    expect(Array.isArray(times)).toBe(true);
    expect(times.length).toBeGreaterThan(0);
  });

  test("updateTimes returns updated times when given a valid date action", () => {
    const initialState = ["17:00", "18:00"];
    const updatedState = updateTimes(initialState, {
      type: "UPDATE_TIMES",
      date: "2026-12-20",
    });

    expect(Array.isArray(updatedState)).toBe(true);
    expect(updatedState.length).toBeGreaterThan(0);
  });

  test("Validates HTML5 attributes and prevents submission when required fields are invalid", () => {
    const mockSubmit = jest.fn();
    render(
      <BookingForm
        availableTimes={["17:00", "18:00"]}
        dispatch={jest.fn()}
        submitForm={mockSubmit}
      />
    );

    const guestsInput = screen.getByLabelText(/Number of guests/i);
    expect(guestsInput).toHaveAttribute("min", "1");
    expect(guestsInput).toHaveAttribute("max", "10");

    const submitButton = screen.getByRole("button", {
      name: /On Click/i,
    });

    // Submit button is disabled while Full Name and Email are empty
    expect(submitButton).toBeDisabled();

    // Fill valid user details
    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: "Maya Lin" },
    });
    fireEvent.change(screen.getByLabelText(/Email Address/i), {
      target: { value: "maya@example.com" },
    });

    expect(submitButton).not.toBeDisabled();

    fireEvent.click(submitButton);
    expect(mockSubmit).toHaveBeenCalledTimes(1);
  });
});
