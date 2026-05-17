import { QRCodeCanvas } from "qrcode.react";

export default function Confirmation() {
  const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");
  const booking = bookings[bookings.length - 1];

  if (!booking) {
    return <h2>No booking found</h2>;
  }

  const qrData = JSON.stringify({
    eventTitle: booking.eventTitle,
    name: booking.name,
    quantity: booking.quantity,
  });

  return (
    <div>
      <h1>Booking Confirmed</h1>

      <div data-testid="qr-code-container">
        <QRCodeCanvas value={qrData} size={200} />
      </div>
    </div>
  );
}