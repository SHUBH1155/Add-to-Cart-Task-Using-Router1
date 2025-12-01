import React, { useEffect, useState } from "react";

/*
  Store page:
  - fetch products from Fake Store API
  - display image, title, price, description (short)
  - Add to Cart button (if already in cart, show "Remove from Cart")
  - responsive grid
*/

const Store = ({ addToCart, removeFromCart, isInCart }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch("https://fakestoreapi.com/products")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch products");
        return res.json();
      })
      .then((data) => {
        setProducts(data);
      })
      .catch((e) => setErr(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main style={{ padding: "1rem 2rem" }}>
      <h2 style={{ textAlign: "center", margin: "1rem 0" }}>Store</h2>

      {loading && <p style={{ textAlign: "center" }}>Loading products...</p>}
      {err && <p style={{ textAlign: "center", color: "red" }}>{err}</p>}

      <div style={styles.grid}>
        {products.map((p) => (
          <article key={p.id} style={styles.card}>
            <img src={p.image} alt={p.title} style={styles.image} />
            <div style={styles.content}>
              <h3 style={styles.title}>{p.title}</h3>
              <p style={styles.description}>
                {p.description.length > 120 ? p.description.slice(0, 120) + "..." : p.description}
              </p>
              <div style={styles.bottom}>
                <div>
                  <p style={styles.price}>${p.price.toFixed(2)}</p>
                </div>
                <div>
                  {isInCart(p.id) ? (
                    <button
                      onClick={() => removeFromCart(p.id)}
                      style={{ ...styles.btn, backgroundColor: "#dc3545" }}
                    >
                      Remove from Cart
                    </button>
                  ) : (
                    <button
                      onClick={() => addToCart({
                        id: p.id,
                        title: p.title,
                        price: p.price,
                        image: p.image,
                        description: p.description,
                      })}
                      style={styles.btn}
                    >
                      Add to Cart
                    </button>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
};

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: "1rem",
    alignItems: "stretch",
  },
  card: {
    background: "white",
    borderRadius: 8,
    boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: 220,
    objectFit: "contain",
    background: "#f7f7f7",
  },
  content: {
    padding: "1rem",
    display: "flex",
    flexDirection: "column",
    flex: 1,
  },
  title: {
    fontSize: "1rem",
    margin: 0,
  },
  description: {
    fontSize: "0.9rem",
    color: "#444",
    margin: "0.5rem 0 1rem 0",
    flex: 1,
  },
  bottom: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  price: {
    fontWeight: 700,
  },
  btn: {
    backgroundColor: "#0d6efd",
    color: "white",
    border: "none",
    padding: "0.45rem 0.75rem",
    borderRadius: 6,
    cursor: "pointer",
  },
};

export default Store;
