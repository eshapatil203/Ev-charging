import { useNavigate } from "react-router-dom";
import bikeImg from "../assets/car.jpg";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      
      {/* LEFT CONTENT */}
      <div className="hero-title slide-text">
        <h1>
          Power Up Your Ride,
          <br />
          Anytime, <span>Anywhere</span>
        </h1>

        <p className="hero-desc">
          Discover a smarter way to travel with our EV charging network.
          <br />
          Seamlessly locate nearby stations, monitor real-time availability,
          and enjoy eco-friendly journeys with zero hassle.
        </p>

        <div className="hero-buttons">
          <button className="hero-btn" onClick={() => navigate("/search-stations")}>Find a Station</button>
          <button className="hero-outline">Explore More</button>
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="hero-right">
        <img src={bikeImg} alt="EV Bike" />
      </div>

      {/* DECORATIVE ELEMENTS */}
      <div className="blur-circle one"></div>
      <div className="blur-circle two"></div>

    </section>
  );
}