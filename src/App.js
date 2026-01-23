import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useCallback, useRef, useState } from "react";

import Navbar from "./components/Navbar";
import Toast from "./components/Toast";

import StreamList from "./pages/StreamList";
import Movies from "./pages/Movies";
import Cart from "./pages/Cart";
import About from "./pages/About";
import Subscriptions from "./pages/Subscriptions";

import { CartProvider } from "./context/CartContext";

function App() {
  const [toast, setToast] = useState({ visible: false, message: "" });
  const timerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToast({ visible: true, message });

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setToast({ visible: false, message: "" });
    }, 2200);
  }, []);

  return (
    <CartProvider>
      <Router>
        <div className="app-shell">
          <Navbar />

          <Routes>
            <Route path="/" element={<StreamList />} />

            <Route path="/browse" element={<Movies showToast={showToast} />} />

            <Route
              path="/subscriptions"
              element={<Subscriptions showToast={showToast} />}
            />

            <Route path="/cart" element={<Cart />} />
            <Route path="/about" element={<About />} />
          </Routes>

          <Toast visible={toast.visible} message={toast.message} />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
