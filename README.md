# 🎟️ Event Discovery & Booking Platform

A modern multi-page event discovery and ticket booking application built using **React**, featuring event browsing, calendar integration, booking system, QR code generation, and dashboard management. The project is fully containerized using Docker for production deployment.

---

## 🚀 Live Features

- 📅 Interactive Event Calendar (react-big-calendar)
- 🎫 Event Booking System with multi-step flow
- 🔍 Event filtering by category
- 📱 QR Code ticket generation
- 💾 LocalStorage-based booking persistence
- 📊 User Dashboard for booked events
- 🔗 Google Calendar integration
- 🧭 Multi-page routing (React Router)

---

## 🧱 Tech Stack

- React (Vite)
- React Router DOM
- Redux Toolkit (state management)
- React Big Calendar
- QRCode.react
- Date-fns
- Docker + Nginx

---

## 📁 Project Structure


src/
│
├── app/ # Redux store
├── components/ # Reusable UI components
├── data/ # Mock event data (events.json)
├── features/ # Redux slices
├── pages/ # All route pages
├── routes/ # App routing
├── utils/ # Helper functions


---

## 📦 Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone <your-repo-url>
cd event-booking-app
2️⃣ Install Dependencies
npm install
3️⃣ Run Development Server
npm run dev

Application runs at:

http://localhost:5173
🧪 Build Project
npm run build
🐳 Docker Setup (Production Ready)
🔧 Build and Run using Docker Compose
docker-compose up --build
🌐 Access Application
http://localhost:3000
📄 Environment Variables

Create a .env file based on .env.example

.env.example
VITE_APP_NAME=Event Booking Platform
VITE_API_BASE_URL=/api
📌 Routes
Route	Description
/	Home page with event list
/calendar	Interactive event calendar
/events/:id	Event details page
/booking/:id	Ticket booking form
/confirmation	Booking confirmation with QR
/dashboard	User booking dashboard
🎯 Key Features Explained
📅 Calendar View

Displays all events in a monthly calendar using react-big-calendar. Events are clickable and redirect to details page.

🎫 Booking System

Users can:

Enter name, email, ticket quantity
Book events
Receive confirmation with QR code
📱 QR Code Generation

Each booking generates a QR code containing:

{
  "eventTitle": "Event Name",
  "name": "User Name",
  "quantity": 2
}
💾 Dashboard Persistence

Bookings are stored in LocalStorage and displayed in the dashboard page.

🐳 Docker Information
Multi-stage build (Node + Nginx)
Production optimized build
Healthcheck enabled
Runs on port 3000
⚙️ Build Strategy
React app built using Vite
Static files generated in /dist
Served via Nginx inside Docker
Container exposed on port 80 → mapped to 3000
🧠 Learning Outcomes
Component-based architecture
State management (Redux Toolkit)
Routing with React Router
Calendar integration
QR code generation
Docker containerization
LocalStorage persistence
🏁 How to Run (Quick Start)
npm install
npm run dev

OR

docker-compose up --build
👨‍💻 Author

shaik mahaboob subhani

Built as a full-stack frontend simulation project to demonstrate real-world React application development skills.