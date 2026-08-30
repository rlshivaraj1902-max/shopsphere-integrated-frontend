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
  const [address1, setAddress1] = useState("");
  const [address2, setAddress2] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handlePhoneChange = (value) => {
    const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
    setPhone(digitsOnly);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const cleanedPhone = phone.trim();
    const cleanedAddress1 = address1.trim();
    const cleanedAddress2 = address2.trim();
    const cleanedCity = city.trim();
    const cleanedState = state.trim();
    const cleanedCountry = country.trim();

    if (!/^\d{10}$/.test(cleanedPhone)) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    if (!cleanedAddress1 || !cleanedCity || !cleanedState || !cleanedCountry) {
      setError(
        "Please complete your address: Address 1, city, state, and country are required.",
      );
      return;
    }

    const fullAddress = [
      cleanedAddress1,
      cleanedAddress2,
      cleanedCity,
      cleanedState,
      cleanedCountry,
    ]
      .filter(Boolean)
      .join(", ");

    setSubmitting(true);
    setError("");

    try {
      await orderApi.checkout({
        phone: cleanedPhone,
        phone_number: cleanedPhone,
        address1: cleanedAddress1,
        address2: cleanedAddress2,
        city: cleanedCity,
        state: cleanedState,
        country: cleanedCountry,
        delivery_address: fullAddress,
        address: fullAddress,
        shipping_address: fullAddress,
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
            onChange={(e) => handlePhoneChange(e.target.value)}
            placeholder="Enter 10-digit phone number"
            inputMode="numeric"
            maxLength={10}
            required
          />
        </div>

        <div className="checkout-form-group">
          <label htmlFor="address1">Address 1</label>
          <input
            id="address1"
            type="text"
            value={address1}
            onChange={(e) => setAddress1(e.target.value)}
            placeholder="House number, street name"
            required
          />
        </div>

        <div className="checkout-form-group">
          <label htmlFor="address2">Address 2</label>
          <input
            id="address2"
            type="text"
            value={address2}
            onChange={(e) => setAddress2(e.target.value)}
            placeholder="Apartment, suite, landmark (optional)"
          />
        </div>

        <div className="checkout-form-group">
          <label htmlFor="city">City</label>
          <input
            id="city"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="City"
            required
          />
        </div>

        <div className="checkout-form-group">
          <label htmlFor="state">State</label>
          <input
            id="state"
            type="text"
            value={state}
            onChange={(e) => setState(e.target.value)}
            placeholder="State"
            required
          />
        </div>

        <div className="checkout-form-group">
          <label htmlFor="country">Country</label>
          <input
            id="country"
            type="text"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="Country"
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
