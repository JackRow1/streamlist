import { useCart } from "../context/CartContext";
import "./Cart.css";
import { Link } from "react-router-dom";

function Cart() {
  const {
    cartItems = [],
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  // Safe price getter (supports price as string/number)
  const getPrice = (item) => {
    const raw = item?.price ?? 0;
    const n = Number(raw);
    return Number.isFinite(n) ? n : 0;
  };

  const subtotal = cartItems.reduce((sum, item) => {
    const qty = Number(item?.quantity ?? 1);
    const safeQty = Number.isFinite(qty) ? qty : 1;
    return sum + getPrice(item) * safeQty;
  }, 0);

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>
      <p className="cart-subtitle">Items ready for purchase</p>

      <div className="user-flow">
        User Flow: Review cart items → Adjust quantity → Remove items → Proceed
        to checkout
      </div>

      <div className="cart-layout">
        {/* LEFT: Items */}
        <div className="cart-items">
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <p>Your cart is empty.</p>
              <Link className="btn" to="/subscriptions">
                Browse Subscriptions
              </Link>
            </div>
          ) : (
            cartItems.map((item) => {
              const price = getPrice(item);
              const qty = item?.quantity ?? 1;

              return (
                <div key={item.id} className="cart-item">
                  <div className="cart-img">IMG</div>

                  <div className="cart-info">
                    <div className="cart-title">{item.name ?? "Untitled Item"}</div>
                    <div className="cart-meta">
                      {item.type === "subscription" ? "Subscription" : "Accessory"} • $
                      {price.toFixed(2)}
                    </div>
                  </div>

                  <div className="cart-actions">
                    <button
                      className="qty-btn"
                      onClick={() => updateQuantity(item.id, qty - 1)}
                      disabled={qty <= 1}
                      title="Decrease"
                    >
                      -
                    </button>

                    <span className="qty">{qty}</span>

                    <button
                      className="qty-btn"
                      onClick={() => updateQuantity(item.id, qty + 1)}
                      title="Increase"
                    >
                      +
                    </button>

                    <button
                      className="remove-btn"
                      onClick={() => removeItem(item.id)}
                      title="Remove"
                    >
                      ×
                    </button>
                  </div>
                </div>
              );
            })
          )}

          {cartItems.length > 0 && (
            <div className="cart-bottom-actions">
              <Link className="btn" to="/subscriptions">
                ← Continue Shopping
              </Link>

              <button className="btn danger" onClick={clearCart}>
                Clear Cart
              </button>
            </div>
          )}
        </div>

        {/* RIGHT: Summary */}
        <div className="cart-summary">
          <div className="summary-box">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <div className="summary-row small">
              <span>Taxes/Fees</span>
              <span>Calculated at checkout</span>
            </div>

            <button className="checkout-btn" disabled={cartItems.length === 0}>
              CHECKOUT
            </button>
          </div>

          <div className="promo-box">
            <input className="promo-input" placeholder="Promo code" />
            <button className="promo-btn">APPLY</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
