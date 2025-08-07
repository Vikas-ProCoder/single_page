import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={{ padding: "1rem", background: "#333", color: "#fff" }}>
      <NavLink to="/" style={linkStyle}>
        Home
      </NavLink>
      <NavLink to="/about" style={linkStyle}>
        About
      </NavLink>
      <NavLink to="/contact" style={linkStyle}>
        Contact
      </NavLink>
    </nav>
  );
};

const linkStyle = ({ isActive }) => ({
  margin: "0 1rem",
  color: isActive ? "#00f0ff" : "#fff",
  textDecoration: "none",
});

export default Navbar;
