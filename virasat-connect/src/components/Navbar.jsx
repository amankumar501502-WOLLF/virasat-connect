import { NavLink } from "react-router-dom";
import Seal from "./Seal.jsx";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="brand">
          <Seal size={30} />
          <span>
            <span className="brand-name">Virasat Connect</span>
            <span className="brand-tag">SIH26195 · Heritage &amp; Culture</span>
          </span>
        </NavLink>
        <nav>
          <ul className="nav-links">
            <li>
              <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/report" className={({ isActive }) => (isActive ? "active" : "")}>
                Report a Site
              </NavLink>
            </li>
            <li>
              <NavLink to="/map" className={({ isActive }) => (isActive ? "active" : "")}>
                Heritage Map
              </NavLink>
            </li>
            <li>
              <NavLink to="/gallery" className={({ isActive }) => (isActive ? "active" : "")}>
                Gallery
              </NavLink>
            </li>
            <li>
              <NavLink to="/admin" className={({ isActive }) => (isActive ? "active" : "")}>
                Moderator
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
