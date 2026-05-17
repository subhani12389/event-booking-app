import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { format, parse, startOfWeek, getDay } from "date-fns";
import { useNavigate } from "react-router-dom";
import eventsData from "../data/events.json";
import enUS from "date-fns/locale/en-US";

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales: { "en-US": enUS },
});

export default function CalendarPage() {
  const navigate = useNavigate();

  const events = eventsData.map((e) => ({
    id: e.id,
    title: e.title,
    start: new Date(e.start),
    end: new Date(e.end),
  }));

  return (
    <div className="container">
      <h1>Event Calendar</h1>

      {/* REQUIRED TEST CONTAINER */}
      <div data-testid="calendar-container" className="card">
        <Calendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          style={{ height: 600 }}
          onSelectEvent={(event) =>
            navigate(`/events/${event.id}`)
          }
        />
      </div>
    </div>
  );
}