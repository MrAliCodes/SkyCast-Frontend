import { CloudSun, MapPin } from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="brand">
        <div className="brand-icon">
          <CloudSun size={27} />
        </div>

        <h2>SkyCast</h2>
      </div>

      <div className="nav-location">
        <MapPin size={17} />
        <span>Weather Around The World</span>
      </div>

      <div className="nav-status">
        <span className="status-dot"></span>
        Live Weather
      </div>
    </nav>
  );
}

export default Navbar;