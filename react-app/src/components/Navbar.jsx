import React from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = ({ cartCount }) => {
  const location = useLocation();
  return (
    <nav style={styles.navbar}>
      <div style={styles.left}>
        <Link to="/" style={{ ...styles.link, textDecoration: "none" }}>
          <h2 style={styles.brand}>FakeStore</h2>
        </Link>
        <Link to="/store" style={styles.link}>
          Store
        </Link>
      </div>

      <div style={styles.right}>
        <Link to="/cart" style={{ ...styles.link, marginRight: 8 }}>
          Cart ({cartCount})
        </Link>
        {/* show current path */}
        <span style={styles.path}>{location.pathname}</span>
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 2rem",
    backgroundColor: "#0d6efd",
    color: "white",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  left: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
  },
  brand: {
    margin: 0,
  },
  link: {
    color: "white",
    fontWeight: 500,
  },
  right: {
    display: "flex",
    alignItems: "center",
  },
  path: {
    opacity: 0.85,
    fontSize: "0.85rem",
    marginLeft: "1rem",
  },
};

export default Navbar;
