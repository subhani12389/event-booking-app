import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="navbar">
      <h2>EventBook</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/calendar">Calendar</Link>
        <Link to="/dashboard">Dashboard</Link>
      </div>
    </div>
  );
}