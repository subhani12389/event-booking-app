import { useEffect, useState } from "react";
import eventsData from "../data/events.json";

export default function Dashboard() {
  const [bookedEvents, setBookedEvents] = useState([]);

  useEffect(() => {
    let bookings = [];

    try {
      bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    } catch {
      bookings = [];
    }

    // Get unique booked event IDs
    const ids = [...new Set(bookings.map((b) => b.eventId))];

    // Match events from mock data
    const filtered = eventsData.filter((e) => ids.includes(e.id));

    setBookedEvents(filtered);
  }, []);

  return (
    <div className="container">
      <h1>My Dashboard</h1>

      {/* REQUIRED TEST CONTAINER */}
      <div data-testid="dashboard-event-list" className="grid">
        {bookedEvents.length === 0 ? (
          <p>No bookings yet</p>
        ) : (
          bookedEvents.map((event) => (
            <div
              key={event.id}
              className="card"
              data-testid={`dashboard-event-${event.id}`}
            >
              <h3>{event.title}</h3>
              <p>{event.category}</p>
              <p>{event.location}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}