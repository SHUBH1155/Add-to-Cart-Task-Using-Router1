import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <main style={styles.container}>
      <div style={styles.card}>
        <h1>Welcome to the Fake Store Demo</h1>
        <p>
          This demo uses the <strong>Fake Store API</strong> to load products.
          Navigate to the Store page to browse items and add them to the cart.
        </p>
        <Link to="/store" style={styles.cta}>
          Go to Store
        </Link>
      </div>
    </main>
  );
};

const styles = {
  container: {
    padding: "3rem 1rem",
    display: "flex",
    justifyContent: "center",
  },
  card: {
    maxWidth: 800,
    textAlign: "center",
    background: "white",
    padding: "2rem",
    borderRadius: 8,
    boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
  },
  cta: {
    display: "inline-block",
    marginTop: "1rem",
    backgroundColor: "#198754",
    color: "white",
    padding: "0.6rem 1rem",
    borderRadius: 6,
    textDecoration: "none",
  },
};

export default Home;
