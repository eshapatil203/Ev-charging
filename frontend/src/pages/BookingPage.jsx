import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PaymentSection, {
  initialPaymentState,
  validatePaymentDetails
} from "../components/PaymentSection";
import "./BookingPage.css";

export default function BookingPage() {
  const { stationId } = useParams();
  const navigate = useNavigate();

  const [station, setStation] = useState(null);
  const [bookingDate, setBookingDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [chargerType, setChargerType] = useState("");
  const [connectorType, setConnectorType] = useState("");
  const [totalAmount, setTotalAmount] = useState(0);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [paymentForm, setPaymentForm] = useState(initialPaymentState);

  // localStorage se user
  const user = JSON.parse(localStorage.getItem("user"));
  const pricePerHour = Number(station?.pricePerHour);
  const hasValidPrice = Number.isFinite(pricePerHour) && pricePerHour > 0;

  useEffect(() => {
    fetch(`http://localhost:8081/api/stations/${stationId}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load station");
        }
        return res.json();
      })
      .then((data) => {
        setStation(data);
        setChargerType(data.chargerType || "");
        setConnectorType(data.connectorType || "");
      })
      .catch((err) => {
        console.error(err);
        setError("Unable to load station details");
      });
  }, [stationId]);

  useEffect(() => {
    if (station && startTime && endTime && hasValidPrice) {
      const start = new Date(`2000-01-01T${startTime}`);
      const end = new Date(`2000-01-01T${endTime}`);

      if (end > start) {
        const diffMs = end - start;
        const diffHours = diffMs / (1000 * 60 * 60);
        const amount = diffHours * pricePerHour;
        setTotalAmount(amount);
      } else {
        setTotalAmount(0);
      }
    } else {
      setTotalAmount(0);
    }
  }, [startTime, endTime, station, hasValidPrice, pricePerHour]);

  const handlePaymentChange = (e) => {
    const { name, value } = e.target;
    setPaymentForm((prev) => ({
      ...prev,
      method: name === "paymentMethod" ? value : prev.method,
      [name === "paymentMethod" ? "method" : name]:
        name === "cardNumber" || name === "walletNumber" || name === "cvv"
          ? value.replace(/\D/g, "")
          : name === "expiry"
            ? value
                .replace(/[^\d]/g, "")
                .slice(0, 4)
                .replace(/(\d{2})(\d{0,2})/, (_, mm, yy) => (yy ? `${mm}/${yy}` : mm))
            : value
    }));
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!user || !user.id) {
      setError("Please login first");
      return;
    }

    if (!bookingDate || !startTime || !endTime || !vehicleNumber) {
      setError("Please fill all required fields");
      return;
    }

    if (!hasValidPrice) {
      setError("This station does not have a valid price. Please choose another station.");
      return;
    }

    if (endTime <= startTime) {
      setError("End time must be greater than start time");
      return;
    }

    const paymentError = validatePaymentDetails(paymentForm, totalAmount);
    if (paymentError) {
      setError(paymentError);
      return;
    }

    const bookingData = {
      userId: user.id,
      stationId: parseInt(stationId),
      bookingDate,
      startTime,
      endTime,
      chargerType,
      connectorType,
      vehicleNumber,
    };

    try {
      const response = await fetch("http://localhost:8081/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookingData),
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || "Booking failed");
      }

      const result = await response.json();
      setMessage(result.message || "Payment successful and booking confirmed");
      setPaymentForm(initialPaymentState);

      setTimeout(() => {
        navigate("/my-bookings");
      }, 1500);
    } catch (err) {
      console.error(err);
      setError(err.message || "Booking failed");
    }
  };

  if (error && !station) {
    return <div className="booking-error">{error}</div>;
  }

  if (!station) {
    return <div className="booking-loading">Loading station details...</div>;
  }

  return (
    <div className="booking-page">
      <div className="booking-container">

        <div className="station-card">
          <h2>{station.stationName}</h2>
          <p><strong>Address:</strong> {station.address}, {station.city}, {station.state}</p>
          <p><strong>Charger Type:</strong> {station.chargerType}</p>
          <p><strong>Connector Type:</strong> {station.connectorType}</p>
          <p><strong>Power Rating:</strong> {station.powerRating}</p>
          <p><strong>Price Per Hour:</strong> {hasValidPrice ? `Rs. ${pricePerHour.toFixed(2)}` : "Not set"}</p>
          <p><strong>Available Chargers:</strong> {station.numberOfChargers}</p>
          <p>
            <strong>Time:</strong>{" "}
            {station.is24Hours ? "24 Hours Open" : `${station.openTime} - ${station.closeTime}`}
          </p>
        </div>

        <div className="booking-form-card">
          <h2>Book Charging Slot</h2>

          {message && <p className="success-msg">{message}</p>}
          {error && <p className="error-msg">{error}</p>}

          <form onSubmit={handleBooking} className="booking-form">
            <div className="form-group">
              <label>Booking Date</label>
              <input
                type="date"
                value={bookingDate}
                onChange={(e) => setBookingDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Start Time</label>
                <input
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>End Time</label>
                <input
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Vehicle Number</label>
              <input
                type="text"
                placeholder="Enter vehicle number"
                value={vehicleNumber}
                onChange={(e) => setVehicleNumber(e.target.value)}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Charger Type</label>
                <input
                  type="text"
                  value={chargerType}
                  onChange={(e) => setChargerType(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Connector Type</label>
                <input
                  type="text"
                  value={connectorType}
                  onChange={(e) => setConnectorType(e.target.value)}
                />
              </div>
            </div>

            <div className="price-box">
              <h3>Total Amount</h3>
              <p>{hasValidPrice ? `Rs. ${totalAmount.toFixed(2)}` : "Price not available"}</p>
            </div>

            <PaymentSection
              amount={totalAmount}
              paymentState={paymentForm}
              onChange={handlePaymentChange}
            />

            <button type="submit" className="book-btn" disabled={!hasValidPrice}>
              Pay & Confirm Booking
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
