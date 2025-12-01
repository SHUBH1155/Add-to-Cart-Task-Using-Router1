import React, { useMemo } from "react";

/*
  Cart page requirements:
  - Show name, price, quantity, remove button
  - Increase/Decrease quantity
  - Total price per item = price * qty
  - Total price (sum)
  - Final price after 10% discount
  - Dynamically update when quantities change
*/

const CartPage = ({ cartItems, increaseQty, decreaseQty, removeFromCart }) => {
  // subtotal
  const subtotal = useMemo(
    () => cartItems.reduce((s, it) => s + it.price * (it.quantity || 1), 0),
    [cartItems]
  );

  const discount = +(subtotal * 0.1).toFixed(2); // 10%
  const finalTotal = +(subtotal - discount).toFixed(2);

  return (
    <main style={{ padding: "1rem 2rem" }}>
      <h2 style={{ margin: "1rem 0", textAlign: "center" }}>Your Cart</h2>

      {cartItems.length === 0 ? (
        <p style={{ textAlign: "center" }}>Your cart is empty. Visit the store to add items.</p>
      ) : (
        <div style={styles.container}>
          <div style={styles.list}>
            {cartItems.map((item) => (
              <div key={item.id} style={styles.item}>
                <img src={item.image} alt={item.title} style={styles.image} />
                <div style={styles.info}>
                  <h4 style={{ margin: 0 }}>{item.title}</h4>
                  <p style={{ margin: "6px 0" }}>{item.description?.slice(0, 120)}{item.description?.length > 120 ? "..." : ""}</p>
                  <div style={styles.row}>
                    <div>
                      <strong>${item.price.toFixed(2)}</strong>
                      <span style={{ marginLeft: 8, color: "#555" }}>
                        x {item.quantity}
                      </span>
                    </div>

                    <div style={styles.qtyControls}>
                      <button onClick={() => decreaseQty(item.id)} style={styles.qtyBtn}>-</button>
                      <span style={{ padding: "0 8px" }}>{item.quantity}</span>
                      <button onClick={() => increaseQty(item.id)} style={styles.qtyBtn}>+</button>
                    </div>

                    <div style={{ minWidth: 120, textAlign: "right" }}>
                      <div>Total:</div>
                      <div style={{ fontWeight: 700 }}>${(item.price * item.quantity).toFixed(2)}</div>
                    </div>

                    <div>
                      <button onClick={() => removeFromCart(item.id)} style={styles.removeBtn}>
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside style={styles.summary}>
            <h3>Order Summary</h3>
            <div style={styles.summaryRow}>
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div style={styles.summaryRow}>
              <span>Discount (10%)</span>
              <span>-${discount.toFixed(2)}</span>
            </div>
            <div style={{ ...styles.summaryRow, fontWeight: 700, fontSize: "1.1rem" }}>
              <span>Total</span>
              <span>${finalTotal.toFixed(2)}</span>
            </div>

            <button style={styles.checkoutBtn} onClick={() => alert("Checkout not implemented in this demo.")}>
              Proceed to Checkout
            </button>
          </aside>
        </div>
      )}
    </main>
  );
};

const styles = {
  container: {
    display: "grid",
    gridTemplateColumns: "1fr 320px", // responsive will be handled in CSS
    gap: "1rem",
  },
  list: {
    background: "white",
    padding: "1rem",
    borderRadius: 8,
    boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
  },
  item: {
    display: "flex",
    gap: "1rem",
    padding: "0.75rem 0",
    borderBottom: "1px solid #eee",
    alignItems: "flex-start",
  },
  image: {
    width: 110,
    height: 110,
    objectFit: "contain",
    background: "#fafafa",
    borderRadius: 6,
  },
  info: {
    flex: 1,
  },
  row: {
    display: "flex",
    gap: "1rem",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: "0.5rem",
  },
  qtyControls: {
    display: "flex",
    alignItems: "center",
  },
  qtyBtn: {
    border: "1px solid #ddd",
    padding: "0.2rem 0.5rem",
    borderRadius: 4,
    cursor: "pointer",
    background: "white",
  },
  removeBtn: {
    backgroundColor: "#dc3545",
    color: "white",
    border: "none",
    padding: "0.35rem 0.6rem",
    borderRadius: 6,
    cursor: "pointer",
  },
  summary: {
    background: "white",
    padding: "1rem",
    borderRadius: 8,
    boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
    height: "fit-content",
  },
  summaryRow: {
    display: "flex",
    justifyContent: "space-between",
    margin: "0.6rem 0",
  },
  checkoutBtn: {
    marginTop: "1rem",
    display: "block",
    width: "100%",
    backgroundColor: "#0d6efd",
    color: "white",
    border: "none",
    padding: "0.7rem",
    borderRadius: 6,
    cursor: "pointer",
  },
};

// small responsive tweak via inline style - handled in index.css too
export default CartPage;
