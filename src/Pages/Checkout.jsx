import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { orderApi } from "../Services/api";
import { useCart } from "../Context/CartContext";
import { useAuth } from "../Context/AuthContext";

export default function Checkout() {
  const { cart, totalPrice, refreshCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const cleanedPhone = phone.trim();
    const cleanedAddress = address.trim();

    if (!cleanedPhone) {
      setError("Please add a phone number so we can contact you.");
      return;
    }

    if (!cleanedAddress) {
      setError("Please add your delivery address before confirming the order.");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      await orderApi.checkout({
        phone: cleanedPhone,
        phone_number: cleanedPhone,
        delivery_address: cleanedAddress,
        address: cleanedAddress,
        shipping_address: cleanedAddress,
      });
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

      <form onSubmit={handleSubmit}>
        <div className="checkout-form-group">
          <label htmlFor="phone">Phone number</label>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter your phone number"
            required
          />
        </div>

        <div className="checkout-form-group">
          <label htmlFor="address">Delivery address</label>
          <textarea
            id="address"
            rows="4"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter your full delivery address"
            required
          />
        </div>

        {error && <p className="checkout-error">{error}</p>}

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
          {submitting ? "Placing Order..." : "Confirm Order"}
        </button>
      </form>
    </main>
  );
}
