import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import CalendarPage from "../pages/CalendarPage";
import EventDetail from "../pages/EventDetail";
import BookingPage from "../pages/BookingPage";
import Confirmation from "../pages/Confirmation";
import Dashboard from "../pages/Dashboard";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/events/:id" element={<EventDetail />} />
        <Route path="/booking/:id" element={<BookingPage />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}