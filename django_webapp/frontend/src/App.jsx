const stations = [
  {
    name: "VoltWay Central",
    area: "MG Road",
    distance: "1.2 km",
    status: "Available",
    power: "120 kW",
    plugs: 6,
    price: "₹18/kWh"
  },
  {
    name: "GreenGrid Hub",
    area: "City Center",
    distance: "2.8 km",
    status: "Filling fast",
    power: "90 kW",
    plugs: 3,
    price: "₹16/kWh"
  },
  {
    name: "ChargePoint Express",
    area: "NH Bypass",
    distance: "5.4 km",
    status: "Available",
    power: "150 kW",
    plugs: 8,
    price: "₹21/kWh"
  }
];

const stats = [
  { label: "Stations online", value: "42" },
  { label: "Open plugs", value: "118" },
  { label: "Avg. wait", value: "07 min" }
];

function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="/">
          <span className="brand-mark">EV</span>
          <span>EVStation</span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#stations">Stations</a>
          <a href="#booking">Booking</a>
          <a href="#support">Support</a>
        </nav>
        <button className="ghost-button">Sign in</button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Fast EV charging near you</p>
            <h1>Find a charger, reserve a plug, and get back on the road.</h1>
            <p className="lead">
              Check live availability, compare charging speed, and book a slot
              before you arrive.
            </p>

            <form className="search-panel">
              <label>
                Location
                <input type="text" defaultValue="Bengaluru" />
              </label>
              <label>
                Connector
                <select defaultValue="ccs">
                  <option value="ccs">CCS fast charge</option>
                  <option value="type2">Type 2</option>
                  <option value="chademo">CHAdeMO</option>
                </select>
              </label>
              <button type="submit" className="primary-button">
                Search
              </button>
            </form>
          </div>

          <aside className="booking-card" id="booking">
            <p className="eyebrow">Next booking</p>
            <h2>VoltWay Central</h2>
            <div className="charge-meter" aria-label="Battery charge preview">
              <span />
            </div>
            <div className="booking-details">
              <span>Today, 7:30 PM</span>
              <span>120 kW charger</span>
              <span>Bay A2 reserved</span>
            </div>
            <button className="primary-button full-width">Reserve plug</button>
          </aside>
        </section>

        <section className="stats-grid" aria-label="Network statistics">
          {stats.map((item) => (
            <article className="stat-card" key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </article>
          ))}
        </section>

        <section className="section-heading" id="stations">
          <div>
            <p className="eyebrow">Nearby stations</p>
            <h2>Available charging points</h2>
          </div>
          <button className="ghost-button">View all</button>
        </section>

        <section className="station-grid" aria-label="Charging stations">
          {stations.map((station) => (
            <article className="station-card" key={station.name}>
              <div className="station-header">
                <div>
                  <h3>{station.name}</h3>
                  <p>{station.area}</p>
                </div>
                <span
                  className={
                    station.status === "Available" ? "status open" : "status busy"
                  }
                >
                  {station.status}
                </span>
              </div>

              <div className="station-data">
                <span>{station.distance}</span>
                <span>{station.power}</span>
                <span>{station.plugs} plugs</span>
                <span>{station.price}</span>
              </div>

              <button className="secondary-button">Book slot</button>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;
