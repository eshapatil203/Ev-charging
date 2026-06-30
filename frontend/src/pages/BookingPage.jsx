import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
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
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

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

  const totalAmount = useMemo(() => {
    if (station && startTime && endTime && hasValidPrice) {
      const start = new Date(`2000-01-01T${startTime}`);
      const end = new Date(`2000-01-01T${endTime}`);

      if (end > start) {
        const diffMs = end - start;
        const diffHours = diffMs / (1000 * 60 * 60);
        return diffHours * pricePerHour;
      }
    }
    return 0;
  }, [startTime, endTime, station, hasValidPrice, pricePerHour]);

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

    navigate("/payment", {
      state: {
        bookingData,
        totalAmount,
        station: {
          stationName: station.stationName,
          address: station.address,
          city: station.city,
          state: station.state,
          pricePerHour
        }
      }
    });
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

            <button type="submit" className="book-btn" disabled={!hasValidPrice}>
              Continue to Payment
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
