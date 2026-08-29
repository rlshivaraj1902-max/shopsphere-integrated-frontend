import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { orderApi } from "../Services/api";
import { useCart } from "../Context/CartContext";
import { useAuth } from "../Context/AuthContext";
export default function Checkout() {
  const { cart, totalPrice, refreshCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await orderApi.checkout();
      await refreshCart();
      alert("Order placed successfully!");
      navigate("/Orders");
    } catch (error) {
      alert(error.message);
    } finally {
      setSubmitting(false);
    }
  };
  if (!cart.length)
    return (
      <div className="page-message">
        Your cart is empty. Add products before checkout.
      </div>
    );
  return (
    <main className="checkout">
      <h1>Checkout</h1>
      <p>
        Signed in as {user?.name} ({user?.email})
      </p>
      <p className="backend-note">
        The current backend checkout creates the order from your server-side
        cart. Address and phone are not stored by this backend.
      </p>
      <form onSubmit={handleSubmit}>
        <div className="checkout-summary">
          {cart.map((item) => (
            <div key={item.id}>
              <span>
                {item.product.name} × {item.quantity}
              </span>
              <strong>
                ₹{(item.product.price * item.quantity).toFixed(2)}
              </strong>
            </div>
          ))}
          <h2>Total: ₹{totalPrice.toFixed(2)}</h2>
        </div>
        <button type="submit" disabled={submitting}>
          {submitting ? "Placing Order..." : "Place Order"}
        </button>
      </form>
    </main>
  );
}
