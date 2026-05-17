import { useNavigate, useParams } from "react-router-dom";
import eventsData from "../data/events.json";

export default function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const event = eventsData.find((e) => e.id === Number(id));

  if (!event) {
    return (
      <div className="container">
        <h2>Event not found</h2>
      </div>
    );
  }

  // Google Calendar format (IMPORTANT FOR TEST CASE)
  const formatDate = (date) => {
    return new Date(date)
      .toISOString()
      .replace(/[-:]/g, "")
      .split(".")[0];
  };

  const googleCalendarUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    event.title
  )}&dates=${formatDate(event.start)}/${formatDate(event.end)}&details=${encodeURIComponent(
    event.description
  )}&location=${encodeURIComponent(event.location)}`;

  return (
    <div className="container">
      {/* TITLE */}
      <h1 data-testid="event-detail-title">{event.title}</h1>

      {/* DETAILS CARD */}
      <div className="card">
        <p data-testid="event-detail-description">
          {event.description}
        </p>

        <p data-testid="event-detail-date">
          📅 {event.start} → {event.end}
        </p>

        <p data-testid="event-detail-location">
          📍 {event.location}
        </p>

        <p>
          💰 Price: ₹{event.price}
        </p>

        <p>
          🏷 Category: {event.category}
        </p>

        {/* BOOK BUTTON */}
        <button
          onClick={() => navigate(`/booking/${event.id}`)}
        >
          Book Now
        </button>

        {/* GOOGLE CALENDAR LINK (IMPORTANT TEST CASE) */}
        <a
          data-testid="add-to-calendar-link"
          href={googleCalendarUrl}
          target="_blank"
          rel="noreferrer"
          style={{
            display: "inline-block",
            marginTop: "10px",
            color: "#2563eb",
            fontWeight: "bold",
          }}
        >
          Add to Google Calendar
        </a>
      </div>
    </div>
  );
}