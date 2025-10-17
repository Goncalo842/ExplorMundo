import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <h1>ExploreMundo</h1>
      <div>
        <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>Home</NavLink>
        <NavLink to="/sobre" className={({ isActive }) => isActive ? "active" : ""}>Sobre</NavLink>
        <NavLink to="/contactos" className={({ isActive }) => isActive ? "active" : ""}>Contactos</NavLink>
      </div>
    </nav>
  );
}
