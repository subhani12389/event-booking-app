import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import eventsData from "../data/events.json";

export default function BookingPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const event = eventsData.find((e) => e.id === Number(id));

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [quantity, setQuantity] = useState(1);

  if (!event) {
    return (
      <div className="container">
        <h2>Event not found</h2>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    const booking = {
      eventId: event.id,
      eventTitle: event.title,
      name,
      email,
      quantity,
    };

    const existing = JSON.parse(localStorage.getItem("bookings") || "[]");

    localStorage.setItem(
      "bookings",
      JSON.stringify([...existing, booking])
    );

    navigate("/confirmation");
  };

  return (
    <div className="container">
      <h1>Book Event</h1>

      {/* EVENT INFO CARD */}
      <div className="card">
        <h3>{event.title}</h3>
        <p>{event.description}</p>
      </div>

      {/* BOOKING FORM (REQUIRED TEST IDS) */}
      <form data-testid="booking-form" onSubmit={handleSubmit}>
        
        {/* NAME */}
        <input
          data-testid="booking-form-name"
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        {/* EMAIL */}
        <input
          data-testid="booking-form-email"
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        {/* QUANTITY */}
        <input
          data-testid="booking-form-quantity"
          type="number"
          min="1"
          placeholder="Number of Tickets"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          required
        />

        {/* SUBMIT BUTTON */}
        <button data-testid="booking-form-submit" type="submit">
          Confirm Booking
        </button>
      </form>
    </div>
  );
}