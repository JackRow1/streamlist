import { NavLink } from "react-router-dom";
import "./Navbar.css";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { cartItems = [] } = useCart();

  const itemCount = cartItems.reduce(
    (sum, item) => sum + (item.quantity ?? 0),
    0
  );

  const linkClass = ({ isActive }) => (isActive ? "active" : "");

  return (
    <div className="navbar">
      <div className="nav-left">
        <NavLink to="/" className="logo">
          StreamList
        </NavLink>

        <div className="nav-links">
          <NavLink to="/cart" className={linkClass}>
            Cart
            {itemCount > 0 && (
              <span className="cart-badge">{itemCount}</span>
            )}
          </NavLink>

          <NavLink to="/subscriptions" className={linkClass}>
            Subscriptions
          </NavLink>

          <NavLink to="/browse" className={linkClass}>
            Movies
          </NavLink>

          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>
        </div>
      </div>

      <div className="nav-right">
        <div className="search-box">
          <input type="text" placeholder="Search" aria-label="Search movies" />
        </div>

        <div className="account-icon" title="Account">
          👤
        </div>
      </div>
    </div>
  );
}

export default Navbar;
