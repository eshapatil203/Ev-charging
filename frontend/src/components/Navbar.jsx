import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="logo">
        <span className="logo-icon">⚡</span>
        <span className="logo-text">EV Charging</span>
      </div>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <a href="#">How It Works</a>
        <Link to="/search-stations">Find Station</Link>
        <a href="#">Blog</a>
      </nav>

      <div className="nav-buttons">
        <Link to="/login"><button className="btn btn-outline">Login</button></Link>
        <Link to="/signup"><button className="btn btn-green">Sign Up</button></Link>
      </div>
    </header>
  );
}
