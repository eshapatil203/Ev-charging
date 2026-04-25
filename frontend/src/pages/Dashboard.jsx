import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />
      <div className="dashboard-container">
        <div className="blur-circle one"></div>
        <div className="blur-circle two"></div>
        <h1>Welcome to EV Charging ⚡</h1>
        <p>Select what you want to do</p>

        <div className="dashboard-cards">

        {/* Add Station */}
        <div className="card" onClick={() => navigate("/add-station")}>
          <h2>➕ Add Station</h2>
          <p>Register your charging station and start earning</p>
        </div>

        {/* Find Station */}
        <div className="card" onClick={() => navigate("/search-stations")}>
          <h2>🔍 Find Station</h2>
          <p>Search and book nearby EV charging stations</p>
        </div>

      </div>
    </div>
    </>
  );
}