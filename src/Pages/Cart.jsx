import { Link } from "react-router-dom";
import { useCart } from "../Context/CartContext";
export default function Cart() {
  const {
    cart,
    loading,
    totalItems,
    totalPrice,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();
  if (loading) return <div className="page-message">Loading your cart...</div>;
  return (
    <main className="cart-page">
      <h1>Shopping Cart</h1>
      <h3>Total Items: {totalItems}</h3>
      <h2>Total Price: ₹{totalPrice.toFixed(2)}</h2>
      {cart.length === 0 ? (
        <div className="page-message">
          <p>Your cart is empty.</p>
          <Link to="/Product" className="cart-btn inline-button">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="cart-list">
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <div>
                <h3>{item.product.name}</h3>
                <p>₹{Number(item.product.price).toFixed(2)} each</p>
                <p>
                  Subtotal: ₹{(item.product.price * item.quantity).toFixed(2)}
                </p>
              </div>
              <div className="quantity-controls">
                <button onClick={() => decreaseQuantity(item)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => increaseQuantity(item)}>+</button>
              </div>
              <button onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          ))}
        </div>
      )}
      {cart.length > 0 && (
        <Link to="/Checkout" className="checkout-link">
          Proceed to Checkout
        </Link>
      )}
    </main>
  );
}
