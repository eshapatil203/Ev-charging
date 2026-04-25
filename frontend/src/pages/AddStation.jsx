import { useState } from "react";
import Navbar from "../components/Navbar";

import { useNavigate } from "react-router-dom";


export default function AddStation() {
  const navigate = useNavigate();
  const storedUser = JSON.parse(localStorage.getItem("user") || "null");
  const userEmail = localStorage.getItem("userEmail") || storedUser?.email || "";
  const [form, setForm] = useState({
    ownerName: "",
    phone: "",
    email: userEmail,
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
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const fillDemoLocation = () => {
    setForm({
      ...form,
      latitude: "18.5204",
      longitude: "73.8567"
    });
  };

 
  const handleSubmit = async (e) => {
  e.preventDefault();

  const pricePerHour = Number(form.pricePerHour);
  const numberOfChargers = Number(form.numberOfChargers);

  if (!Number.isFinite(pricePerHour) || pricePerHour <= 0) {
    alert("Please enter a valid price per hour");
    return;
  }

  if (!Number.isFinite(numberOfChargers) || numberOfChargers <= 0) {
    alert("Please enter a valid number of chargers");
    return;
  }

  const stationData = {
    ...form,
    email: userEmail || form.email,
    numberOfChargers,
    pricePerHour,
    latitude: form.latitude ? Number(form.latitude) : null,
    longitude: form.longitude ? Number(form.longitude) : null
  };

  try {
    const res = await fetch("http://localhost:8081/api/stations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(stationData)
    });

    if (res.ok) {
      localStorage.setItem("stationData", JSON.stringify(stationData));
      alert("Station Added Successfully 🚀");
      navigate("/Profile");
    } else {
      alert("Failed to save station");
    }
  } catch (err) {
    console.error(err);
    alert("Something went wrong");
  }
};

  return (
    <div className="station-page">
      <Navbar />
      <div className="station-shell">

        <h1 className="main-title">Add EV Charging Station ⚡</h1>

        <form onSubmit={handleSubmit} className="form-sections">

          {/* OWNER */}
          <div className="form-card">
            <h3>Owner Information</h3>

            <div className="form-grid one">
              <input name="ownerName" placeholder="Owner Name" onChange={handleChange} />
            </div>

            <div className="form-grid two">
              <input name="phone" placeholder="Phone" onChange={handleChange} />
              <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
            </div>

            <input name="businessName" placeholder="Business Name" onChange={handleChange} />
          </div>

          {/* STATION */}
          <div className="form-card">
            <h3>Station Address</h3>

            <input name="stationName" placeholder="Station Name" onChange={handleChange} />
            <input name="address" placeholder="Full Address" onChange={handleChange} />

            <div className="form-grid three">
              <input name="city" placeholder="City" onChange={handleChange} />
              <input name="state" placeholder="State" onChange={handleChange} />
              <input name="pincode" placeholder="Pincode" onChange={handleChange} />
            </div>

            <input name="landmark" placeholder="Landmark" onChange={handleChange} />
          </div>

          {/* LOCATION */}
          <div className="form-card">
            <h3>Location (Map)</h3>

            <div className="map-box">
              <p>Google Map Picker (click button for now)</p>
              <button type="button" onClick={fillDemoLocation}>
                Select Demo Location
              </button>
            </div>

            <div className="form-grid two">
              <input name="latitude" placeholder="Latitude" value={form.latitude} onChange={handleChange} />
              <input name="longitude" placeholder="Longitude" value={form.longitude} onChange={handleChange} />
            </div>
          </div>

          {/* CHARGER */}
          <div className="form-card">
            <h3>Charger Details</h3>

            <div className="form-grid two">
              <select name="chargerType" onChange={handleChange}>
                <option>Charger Type</option>
                <option>AC Charger</option>
                <option>DC Fast Charger</option>
              </select>

              <select name="connectorType" onChange={handleChange}>
                <option>Connector Type</option>
                <option>CCS</option>
                <option>Type 2</option>
                <option>CHAdeMO</option>
              </select>
            </div>

            <div className="form-grid two">
              <select name="powerRating" onChange={handleChange}>
                <option>Power Rating</option>
                <option>3.3 kW</option>
                <option>7 kW</option>
                <option>22 kW</option>
                <option>50 kW</option>
                <option>120 kW</option>
              </select>

              <input
                type="number"
                name="numberOfChargers"
                placeholder="Number of Chargers"
                min="1"
                value={form.numberOfChargers}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* PRICING */}
          <div className="form-card">
            <h3>Pricing</h3>
            <input
              type="number"
              name="pricePerHour"
              placeholder="Price per Hour Rs."
              min="1"
              step="0.01"
              value={form.pricePerHour}
              onChange={handleChange}
              required
            />
          </div>

          {/* AVAILABILITY */}
          <div className="form-card">
            <h3>Availability</h3>

            <div className="form-grid two">
              <input type="time" name="openTime" onChange={handleChange} />
              <input type="time" name="closeTime" onChange={handleChange} />
            </div>

            <label>
              <input type="checkbox" name="is24Hours" onChange={handleChange} />
              Open 24 Hours
            </label>
          </div>

          <button className="submit-btn">Save Station</button>

        </form>
      </div>
    </div>
  );
}
