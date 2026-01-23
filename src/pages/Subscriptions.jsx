import { subscriptions, accessories } from "../data/Data";
import { useCart } from "../context/CartContext";
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Subscriptions.css";

function Subscriptions({ showToast }) {
  const { addItem } = useCart();
  const [warning, setWarning] = useState("");

  const handleAdd = (item) => {
    const result = addItem(item);

    if (result?.error) {
      setWarning(result.error);
      showToast?.(result.error);
      setTimeout(() => setWarning(""), 2500);
      return;
    }

    setWarning("");
    showToast?.(`Added to cart: ${item.name}`);
  };

  return (
    <div className="subs-page">
      <h1>Subscriptions</h1>
      <p className="subtitle">
        Choose one subscription plan. Accessories can be added multiple times.
      </p>

      <div style={{ marginBottom: 12 }}>
        <Link to="/cart">Go to Cart →</Link>
      </div>

      {warning && <div className="warning">{warning}</div>}

      <h2>Subscription Plans</h2>
      <div className="grid">
        {subscriptions.map((p) => (
          <div className="card" key={p.id}>
            <h3>{p.name}</h3>
            <p className="price">${Number(p.price).toFixed(2)}</p>
            <button className="btn" onClick={() => handleAdd(p)}>
              Add Subscription
            </button>
          </div>
        ))}
      </div>

      <h2>EZTech Accessories</h2>
      <div className="grid">
        {accessories.map((p) => (
          <div className="card" key={p.id}>
            <h3>{p.name}</h3>
            <p className="price">${Number(p.price).toFixed(2)}</p>
            <button className="btn" onClick={() => handleAdd(p)}>
              Add Accessory
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Subscriptions;
