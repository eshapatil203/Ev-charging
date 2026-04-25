import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PaymentSection, {
  initialPaymentState,
  validatePaymentDetails
} from "../components/PaymentSection";
import "./Profile.css";

const initialStationForm = {
  ownerName: "",
  phone: "",
  email: "",
  businessName: "",
  stationName: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
  landmark: "",
  latitude: "",
  longitude: "",
  chargerType: "",
  connectorType: "",
  powerRating: "",
  numberOfChargers: "",
  pricePerHour: "",
  openTime: "",
  closeTime: "",
  is24Hours: false
};

export default function Profile() {
  const navigate = useNavigate();
  const storedUser = JSON.parse(localStorage.getItem("user") || "null");
  const [user, setUser] = useState(storedUser);
  const [stations, setStations] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [allStations, setAllStations] = useState([]);
  const [showAddStation, setShowAddStation] = useState(false);
  const [stationForm, setStationForm] = useState({ ...initialStationForm });
  const [stationError, setStationError] = useState("");
  const [stationSuccess, setStationSuccess] = useState("");
  const [showBooking, setShowBooking] = useState(false);
  const [showBookingsList, setShowBookingsList] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    stationId: "",
    bookingDate: "",
    startTime: "",
    endTime: "",
    vehicleNumber: "",
    chargerType: "",
    connectorType: ""
  });
  const [paymentForm, setPaymentForm] = useState(initialPaymentState);
  const [bookingError, setBookingError] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState("");
  const [bookingAmount, setBookingAmount] = useState(0);
  const userEmail = localStorage.getItem("userEmail") || storedUser?.email || "";
  const email = userEmail;

  const fetchStations = () => {
    if (!email) return;

    fetch(`http://localhost:8081/api/stations/my?email=${encodeURIComponent(email)}`)
      .then(res => res.json())
      .then(data => setStations(Array.isArray(data) ? data : []))
      .catch(err => console.error(err));
  };

  const fetchBookings = () => {
    if (!email) return;

    fetch(`http://localhost:8081/api/bookings/owner?email=${encodeURIComponent(email)}`)
      .then(res => res.json())
      .then(data => setBookings(Array.isArray(data) ? data : []))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    if (!email) { navigate("/login"); return; }
    fetchStations();
    fetchBookings();
    fetch("http://localhost:8081/api/stations")
      .then(res => res.json())
      .then(data => setAllStations(Array.isArray(data) ? data : []))
      .catch(err => console.error(err));
  }, [email, navigate]);

  const handleStationChange = (e) => {
    const { name, value, type, checked } = e.target;
    setStationForm(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const fillDemoLocation = () => {
    setStationForm(prev => ({ ...prev, latitude: "18.5204", longitude: "73.8567" }));
  };

  const openAddStation = () => {
    setStationError("");
    setStationSuccess("");
    setShowAddStation(true);
  };

  const closeAddStation = () => {
    setShowAddStation(false);
  };

  const handleStationSubmit = async (e) => {
    e.preventDefault();
    setStationError("");
    setStationSuccess("");

    const pricePerHour = Number(stationForm.pricePerHour);
    const numberOfChargers = Number(stationForm.numberOfChargers);

    if (!Number.isFinite(pricePerHour) || pricePerHour <= 0) {
      setStationError("Please enter a valid price per hour.");
      return;
    }
    if (!Number.isFinite(numberOfChargers) || numberOfChargers <= 0) {
      setStationError("Please enter a valid number of chargers.");
      return;
    }
    if (!stationForm.stationName || !stationForm.address || !stationForm.city || !stationForm.state) {
      setStationError("Please fill all required station details.");
      return;
    }

    const stationData = {
      ...stationForm,
      email: userEmail || stationForm.email,
      numberOfChargers,
      pricePerHour,
      latitude: stationForm.latitude ? Number(stationForm.latitude) : null,
      longitude: stationForm.longitude ? Number(stationForm.longitude) : null
    };

    try {
      const res = await fetch("http://localhost:8081/api/stations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(stationData)
      });

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(errorText || "Failed to save station");
      }

      setStationSuccess("Station added successfully.");
      setStationForm({ ...initialStationForm, email: userEmail });
      fetchStations();
    } catch (err) {
      console.error(err);
      setStationError(err.message || "Something went wrong.");
    }
  };

  const openBooking = () => {
    setBookingError("");
    setBookingSuccess("");
    setPaymentForm(initialPaymentState);
    setShowBooking(true);
  };

  const closeBooking = () => {
    setShowBooking(false);
  };

  const handleBookingChange = (e) => {
    const { name, value } = e.target;
    setBookingForm(prev => ({ ...prev, [name]: value }));
  };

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

  const selectedBookingStation = allStations.find(st => String(st.id) === String(bookingForm.stationId));
  const selectedStationPrice = Number(selectedBookingStation?.pricePerHour);

  useEffect(() => {
    if (!bookingForm.startTime || !bookingForm.endTime || !Number.isFinite(selectedStationPrice)) {
      setBookingAmount(0);
      return;
    }

    const start = new Date(`2000-01-01T${bookingForm.startTime}`);
    const end = new Date(`2000-01-01T${bookingForm.endTime}`);
    if (end > start) {
      const diffHours = (end - start) / (1000 * 60 * 60);
      setBookingAmount(diffHours * selectedStationPrice);
    } else {
      setBookingAmount(0);
    }
  }, [bookingForm.startTime, bookingForm.endTime, selectedStationPrice]);

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setBookingError("");
    setBookingSuccess("");

    const user = JSON.parse(localStorage.getItem("user") || "null");
    if (!user?.id) {
      setBookingError("Please login before booking.");
      return;
    }

    if (!bookingForm.stationId || !bookingForm.bookingDate || !bookingForm.startTime || !bookingForm.endTime || !bookingForm.vehicleNumber) {
      setBookingError("Please fill all required booking details.");
      return;
    }

    if (bookingForm.endTime <= bookingForm.startTime) {
      setBookingError("End time must be later than start time.");
      return;
    }

    const paymentError = validatePaymentDetails(paymentForm, bookingAmount);
    if (paymentError) {
      setBookingError(paymentError);
      return;
    }

    const bookingData = {
      userId: user.id,
      stationId: Number(bookingForm.stationId),
      bookingDate: bookingForm.bookingDate,
      startTime: bookingForm.startTime,
      endTime: bookingForm.endTime,
      chargerType: bookingForm.chargerType || selectedBookingStation?.chargerType || "",
      connectorType: bookingForm.connectorType || selectedBookingStation?.connectorType || "",
      vehicleNumber: bookingForm.vehicleNumber
    };

    try {
      const response = await fetch("http://localhost:8081/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(bookingData)
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || "Booking failed");
      }

      const result = await response.json();
      setBookingSuccess(result.message || "Payment successful and booking confirmed.");
      setBookingForm({ stationId: "", bookingDate: "", startTime: "", endTime: "", vehicleNumber: "", chargerType: "", connectorType: "" });
      setPaymentForm(initialPaymentState);
      setBookingAmount(0);
      setTimeout(() => {
        setShowBooking(false);
      }, 1200);
    } catch (err) {
      console.error(err);
      setBookingError(err.message || "Something went wrong while booking.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userName");
    navigate("/login");
  };

  const displayName = user?.fullName || user?.name || localStorage.getItem("userName") || "User";
  const initials = displayName.split(" ").map(n => n[0]).join("") || "?";

  return (
    <div className="profile-page">
      <aside className="profile-sidebar">
        <div className="sidebar-top">
          <div className="logo-box">⚡</div>
          <h2>EV CHARGE</h2>
          <p>Owner Panel</p>
        </div>

        <nav className="sidebar-menu">
          <Link to="/profile" className="menu-item active">
            <span>🏠</span><span>Dashboard</span>
          </Link>
          <button type="button" className="menu-item add-station-btn" onClick={openAddStation}>
            <span>➕</span><span>Add Station</span>
          </button>
          <Link to="/my-stations" className="menu-item">
            <span>📍</span><span>My Stations</span>
          </Link>
          <button type="button" className="menu-item" onClick={() => setShowBookingsList(!showBookingsList)}>
            <span>📅</span><span>Bookings</span>
          </button>
          <Link to="/my-bookings" className="menu-item">
            <span>📖</span><span>Booking History</span>
          </Link>
        </nav>

        <div className="sidebar-user">
          <div className="user-avatar">{initials}</div>
          <div>
            <h4>{displayName}</h4>
            <p>Station Owner</p>
          </div>
        </div>
      </aside>

      <main className="profile-content">
        <div className="profile-header">
          <div>
            <h1>Welcome back, {displayName.split(" ")[0]} ⚡</h1>
            <p>Manage your EV stations, bookings, and profile details.</p>
          </div>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <h3>{stations.length}</h3>
            <p>Total Stations</p>
          </div>
          <div className="stat-card">
            <h3>{bookings.length}</h3>
            <p>Station Bookings</p>
          </div>
          <div className="stat-card">
            <h3>{bookings.filter(b => b.status === "Confirmed").length}</h3>
            <p>Active Bookings</p>
          </div>
        </div>

        <div className="profile-sections">
          <div className="profile-card">
            <h2>Owner Profile</h2>
            <div className="profile-info">
              <div className="info-row">
                <span>Name</span>
                <strong>{displayName}</strong>
              </div>
              <div className="info-row">
                <span>Email</span>
                <strong>{user?.email || "-"}</strong>
              </div>
            </div>
          </div>

          {showBookingsList && (
            <>
              <div className="booking-card">
                <h2>Station Bookings</h2>
                {bookings.length === 0 ? (
                  <p>No station bookings found.</p>
                ) : (
                  bookings.map(b => (
                    <div className="booking-box" key={b.id}>
                      <h3>{b.station?.stationName || "Station Booking"}</h3>
                      <p><strong>Customer:</strong> {b.user?.fullName || b.user?.email || "-"}</p>
                      <p><strong>Vehicle:</strong> {b.vehicleNumber || "-"}</p>
                      <p><strong>Date:</strong> {b.bookingDate}</p>
                      <p><strong>Time:</strong> {b.startTime} - {b.endTime}</p>
                      <p><strong>Amount:</strong> Rs. {Number(b.totalAmount || 0).toFixed(2)}</p>
                      <span className={`booking-status ${b.status === "Confirmed" ? "" : "pending"}`}>
                        {b.status}
                      </span>
                    </div>
                  ))
                )}
              </div>
              <div className="booking-footer">
                <Link to="/my-bookings" className="book-btn">
                  View All Bookings
                </Link>
              </div>
            </>
          )}
        </div>

        {showBooking && (
          <div className="booking-panel">
            <div className="booking-panel-card">
              <div className="add-station-header">
                <div>
                  <h2>Book a Station</h2>
                  <p>Reserve a charging slot from this dashboard.</p>
                </div>
                <button type="button" className="close-modal-btn" onClick={closeBooking}>
                  ✕
                </button>
              </div>

              <form className="add-station-form" onSubmit={handleBookingSubmit}>
                {bookingError && <p className="form-error">{bookingError}</p>}
                {bookingSuccess && <p className="form-success">{bookingSuccess}</p>}

                <div className="form-card">
                  <h3>Select Station</h3>
                  <select name="stationId" value={bookingForm.stationId} onChange={handleBookingChange}>
                    <option value="">Choose station</option>
                    {allStations.map(st => (
                      <option key={st.id} value={st.id}>
                        {st.stationName} — {st.city}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-card">
                  <h3>Booking Details</h3>
                  <div className="form-grid two">
                    <input type="date" name="bookingDate" value={bookingForm.bookingDate} onChange={handleBookingChange} min={new Date().toISOString().split("T")[0]} />
                    <input type="time" name="startTime" value={bookingForm.startTime} onChange={handleBookingChange} />
                  </div>
                  <div className="form-grid two">
                    <input type="time" name="endTime" value={bookingForm.endTime} onChange={handleBookingChange} />
                    <input type="text" name="vehicleNumber" placeholder="Vehicle Number" value={bookingForm.vehicleNumber} onChange={handleBookingChange} />
                  </div>
                </div>

                <div className="form-card">
                  <h3>Charger Type</h3>
                  <div className="form-grid two">
                    <input type="text" name="chargerType" placeholder="Charger Type" value={bookingForm.chargerType || selectedBookingStation?.chargerType || ""} onChange={handleBookingChange} />
                    <input type="text" name="connectorType" placeholder="Connector Type" value={bookingForm.connectorType || selectedBookingStation?.connectorType || ""} onChange={handleBookingChange} />
                  </div>
                </div>

                <div className="form-card">
                  <h3>Total Amount</h3>
                  <p className="form-success">{Number.isFinite(bookingAmount) && bookingAmount > 0 ? `Rs. ${bookingAmount.toFixed(2)}` : "Price will calculate after time selection"}</p>
                </div>

                <PaymentSection
                  amount={bookingAmount}
                  paymentState={paymentForm}
                  onChange={handlePaymentChange}
                />

                <button className="submit-btn" type="submit" disabled={!bookingForm.stationId || !bookingForm.bookingDate || !bookingForm.startTime || !bookingForm.endTime}>
                  Pay & Confirm Booking
                </button>
              </form>
            </div>
          </div>
        )}
      </main>



      {showAddStation && (
        <div className="add-station-backdrop" onClick={closeAddStation}>
          <div className="add-station-modal" onClick={(e) => e.stopPropagation()}>
            <div className="add-station-header">
              <div>
                <h2>Add New Station</h2>
                <p>Enter station details on this page without navigating away.</p>
              </div>
              <button type="button" className="close-modal-btn" onClick={closeAddStation}>
                ✕
              </button>
            </div>

            <form className="add-station-form" onSubmit={handleStationSubmit}>
              {stationError && <p className="form-error">{stationError}</p>}
              {stationSuccess && <p className="form-success">{stationSuccess}</p>}

              <div className="form-card">
                <h3>Owner Information</h3>
                <div className="form-grid two">
                  <input name="ownerName" placeholder="Owner Name" value={stationForm.ownerName} onChange={handleStationChange} />
                  <input name="phone" placeholder="Phone" value={stationForm.phone} onChange={handleStationChange} />
                </div>
                <div className="form-grid two">
                  <input name="email" placeholder="Email" value={userEmail || stationForm.email} onChange={handleStationChange} />
                  <input name="businessName" placeholder="Business Name" value={stationForm.businessName} onChange={handleStationChange} />
                </div>
              </div>

              <div className="form-card">
                <h3>Station Address</h3>
                <input name="stationName" placeholder="Station Name" value={stationForm.stationName} onChange={handleStationChange} />
                <input name="address" placeholder="Full Address" value={stationForm.address} onChange={handleStationChange} />
                <div className="form-grid three">
                  <input name="city" placeholder="City" value={stationForm.city} onChange={handleStationChange} />
                  <input name="state" placeholder="State" value={stationForm.state} onChange={handleStationChange} />
                  <input name="pincode" placeholder="Pincode" value={stationForm.pincode} onChange={handleStationChange} />
                </div>
                <input name="landmark" placeholder="Landmark" value={stationForm.landmark} onChange={handleStationChange} />
              </div>

              <div className="form-card">
                <h3>Location</h3>
                <div className="map-box">
                  <p>Use demo location or enter coordinates.</p>
                  <button type="button" onClick={fillDemoLocation}>Demo Location</button>
                </div>
                <div className="form-grid two">
                  <input name="latitude" placeholder="Latitude" value={stationForm.latitude} onChange={handleStationChange} />
                  <input name="longitude" placeholder="Longitude" value={stationForm.longitude} onChange={handleStationChange} />
                </div>
              </div>

              <div className="form-card">
                <h3>Charger Details</h3>
                <div className="form-grid two">
                  <select name="chargerType" value={stationForm.chargerType} onChange={handleStationChange}>
                    <option value="">Charger Type</option>
                    <option>AC Charger</option>
                    <option>DC Fast Charger</option>
                  </select>
                  <select name="connectorType" value={stationForm.connectorType} onChange={handleStationChange}>
                    <option value="">Connector Type</option>
                    <option>CCS</option>
                    <option>Type 2</option>
                    <option>CHAdeMO</option>
                  </select>
                </div>
                <div className="form-grid two">
                  <select name="powerRating" value={stationForm.powerRating} onChange={handleStationChange}>
                    <option value="">Power Rating</option>
                    <option>3.3 kW</option>
                    <option>7 kW</option>
                    <option>22 kW</option>
                    <option>50 kW</option>
                    <option>120 kW</option>
                  </select>
                  <input type="number" name="numberOfChargers" placeholder="Number of Chargers" min="1" value={stationForm.numberOfChargers} onChange={handleStationChange} />
                </div>
              </div>

              <div className="form-card">
                <h3>Pricing & Availability</h3>
                <input type="number" name="pricePerHour" placeholder="Price per Hour Rs." min="1" step="0.01" value={stationForm.pricePerHour} onChange={handleStationChange} />
                <div className="form-grid two">
                  <input type="time" name="openTime" value={stationForm.openTime} onChange={handleStationChange} />
                  <input type="time" name="closeTime" value={stationForm.closeTime} onChange={handleStationChange} />
                </div>
                <label className="checkbox-label">
                  <input type="checkbox" name="is24Hours" checked={stationForm.is24Hours} onChange={handleStationChange} />
                  Open 24 Hours
                </label>
              </div>

              <button className="submit-btn" type="submit">Save Station</button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
