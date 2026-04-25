import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./BookingPage.css";

export default function MyBookings() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user?.id) {
      navigate("/login");
      return;
    }

    fetch(`http://localhost:8081/api/bookings/user/${user.id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load bookings");
        }
        return res.json();
      })
      .then((data) => setBookings(Array.isArray(data) ? data : []))
      .catch((err) => {
        console.error(err);
        setError("Unable to load your bookings");
      });
  }, [navigate, user?.id]);

  return (
    <div className="booking-page">
      <div className="booking-container">
        <div className="booking-form-card">
          <h2>My Bookings</h2>

          {error && <p className="error-msg">{error}</p>}

          {!error && bookings.length === 0 ? (
            <p>No bookings found.</p>
          ) : (
            bookings.map((booking) => (
              <div className="booking-box" key={booking.id}>
                <h3>{booking.station?.stationName || "Station Booking"}</h3>
                <p><strong>Date:</strong> {booking.bookingDate}</p>
                <p><strong>Time:</strong> {booking.startTime} - {booking.endTime}</p>
                <p><strong>Vehicle:</strong> {booking.vehicleNumber || "-"}</p>
                <p><strong>Amount:</strong> Rs. {Number(booking.totalAmount || 0).toFixed(2)}</p>
                <span className="booking-status">{booking.status}</span>
              </div>
            ))
          )}

          <Link to="/search-stations" className="book-btn">Book Another Station</Link>
        </div>
      </div>
    </div>
  );
}
