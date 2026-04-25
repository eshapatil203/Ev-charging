import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./SearchStaions.css";

export default function SearchStations() {
  const [stations, setStations] = useState([]);
  const [searchCity, setSearchCity] = useState("");
  const [searchType, setSearchType] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8081/api/stations")
      .then((res) => res.json())
      .then((data) => setStations(data))
      .catch((err) => console.error("Error fetching stations:", err));
  }, []);

  const filteredStations = stations.filter((station) => {
    const cityMatch = station.city
      ?.toLowerCase()
      .includes(searchCity.toLowerCase());

    const typeMatch = searchType
      ? station.chargerType === searchType
      : true;

    return cityMatch && typeMatch;
  });

  return (
    <>
      <Navbar />
      <div className="search-station-page">
        <div className="search-station-wrapper">
          {/* Header */}
        <div className="search-header">
          <div>
            <h1>Find EV Charging Stations ⚡</h1>
            <p>
              Search nearby stations by city and charger type, then book your slot easily.
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="search-filter-box">
          <div className="filter-group">
            <label>Search by City</label>
            <input
              type="text"
              placeholder="Enter city name"
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
            />
          </div>

          <div className="filter-group">
            <label>Charger Type</label>
            <select
              value={searchType}
              onChange={(e) => setSearchType(e.target.value)}
            >
              <option value="">All Charger Types</option>
              <option value="AC Charger">AC Charger</option>
              <option value="DC Fast Charger">DC Fast Charger</option>
            </select>
          </div>
        </div>

        {/* Map Section */}
        <div className="map-section">
          <iframe
            title="EV Station Map"
            src="https://www.google.com/maps?q=Pune&z=12&output=embed"
            loading="lazy"
            allowFullScreen
          ></iframe>
        </div>

        {/* Station List */}
        <div className="station-list-section">
          <h2>Stations List</h2>

          {filteredStations.length > 0 ? (
            <div className="station-table">
              <div className="station-table-head">
                <span>Station Name</span>
                <span>City</span>
                <span>Charger Type</span>
                <span>Price</span>
                <span>Timing</span>
                <span>Action</span>
              </div>

              {filteredStations.map((station) => (
                <div className="station-table-row" key={station.id}>
                  <div className="station-name-box">
                    <div className="station-icon">⚡</div>
                    <div>
                      <h3>{station.stationName}</h3>
                      <p>{station.address}</p>
                    </div>
                  </div>

                  <span>{station.city}</span>
                  <span>{station.chargerType}</span>
                  <span>
                    {Number(station.pricePerHour) > 0
                      ? `Rs. ${Number(station.pricePerHour).toFixed(2)}/hour`
                      : "Not set"}
                  </span>
                  <span>
                    {station.is24Hours
                      ? "24 Hours Open"
                      : `${station.openTime} - ${station.closeTime}`}
                  </span>

                  <button
                    className="book-btn"
                    onClick={() => navigate(`/book/${station.id}`)}
                  >
                    Book
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-station-box">
              <p>No stations found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
    </>
  );
}
