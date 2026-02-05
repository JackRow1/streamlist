import "./Subscriptions.css";
import { subscriptions, accessories } from "../data/Data";
import { useCart } from "../context/CartContext";

function Subscriptions({ showToast }) {
  const { addItem, warning } = useCart();

  const handleAdd = (product) => {
    const res = addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      type: product.type, // "subscription" or "accessory"
    });

    if (res?.error) {
      showToast?.(res.error);
      return;
    }

    showToast?.(`Added to cart: ${product.name}`);
  };

  return (
    <div className="subs-page">
      <h1>Subscriptions</h1>
      <p className="subtitle">Choose a plan or add an accessory</p>

      {warning && <div className="warning">{warning}</div>}

      <h2>Plans</h2>
      <div className="grid">
        {subscriptions.map((p) => (
          <div className="card" key={p.id}>
            <div>{p.name}</div>
            <div className="price">${Number(p.price).toFixed(2)} / month</div>
            <button className="btn" onClick={() => handleAdd(p)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <h2>Accessories</h2>
      <div className="grid">
        {accessories.map((p) => (
          <div className="card" key={p.id}>
            <div>{p.name}</div>
            <div className="price">${Number(p.price).toFixed(2)}</div>
            <button className="btn" onClick={() => handleAdd(p)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Subscriptions;
