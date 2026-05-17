import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import eventsData from "../data/events.json";

export default function Home() {
  const [events, setEvents] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [category, setCategory] = useState("All");

  const navigate = useNavigate();

  useEffect(() => {
    setEvents(eventsData);
    setFiltered(eventsData);
  }, []);

  const handleFilter = (cat) => {
    setCategory(cat);

    if (cat === "All") {
      setFiltered(events);
    } else {
      setFiltered(events.filter((e) => e.category === cat));
    }
  };

  return (
    <div className="container">
      <h1>Explore Events</h1>

      {/* FILTER SECTION (REQUIRED TEST ID) */}
      <select
        data-testid="category-filter"
        value={category}
        onChange={(e) => handleFilter(e.target.value)}
      >
        <option value="All">All</option>
        <option value="Music">Music</option>
        <option value="Technology">Technology</option>
        <option value="Sports">Sports</option>
        <option value="Art">Art</option>
      </select>

      {/* EVENT LIST CONTAINER (REQUIRED TEST ID) */}
      <div
        data-testid="event-list-container"
        className="grid"
      >
        {filtered.map((event) => (
          <div
            key={event.id}
            className="card"
            data-testid={`event-card-${event.id}`}
            onClick={() => navigate(`/events/${event.id}`)}
          >
            <h3>{event.title}</h3>

            <p><b>Category:</b> {event.category}</p>

            <p><b>Location:</b> {event.location}</p>

            <p><b>Price:</b> ₹{event.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}