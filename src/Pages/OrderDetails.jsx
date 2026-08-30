import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { orderApi } from "../Services/api";

function formatOrderDate(order) {
  const timestamp =
    order?.created_at ??
    order?.createdAt ??
    order?.placed_at ??
    order?.placedAt ??
    order?.ordered_at ??
    order?.orderedAt ??
    order?.date ??
    order?.timestamp;

  if (!timestamp) return "Date not available";

  const date = new Date(timestamp);

  if (Number.isNaN(date.getTime())) {
    return String(timestamp);
  }

  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function formatCurrency(value) {
  const numericValue = Number(value ?? 0);
  return `₹${Number.isFinite(numericValue) ? numericValue.toFixed(2) : "0.00"}`;
}

export default function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchOrder = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await orderApi.get(id);
        if (isMounted) setOrder(data);
      } catch (fetchError) {
        if (isMounted) {
          console.error("Failed to load order details:", fetchError);
          setError("Order not found or could not be loaded.");
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchOrder();

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading)
    return <div className="page-message">Loading order details...</div>;
  if (error) return <div className="page-message">{error}</div>;
  if (!order) return <div className="page-message">No order found.</div>;

  const items = Array.isArray(order.items) ? order.items : [];
  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 0),
    0,
  );
  const shipping = Number(order.shipping_fee ?? order.shippingFee ?? 0);
  const total = Number(
    order.total_amount ?? order.totalAmount ?? subtotal + shipping,
  );

  return (
    <main className="order-detail-page">
      <div className="order-detail-header">
        <div>
          <Link to="/Orders" className="link-button secondary-link">
            ← Back to orders
          </Link>
          <h1>Order #{order.id}</h1>
        </div>
        <span className="order-status">{order.status}</span>
      </div>

      <section className="order-detail-card">
        <div className="order-detail-summary">
          <div>
            <p className="label">Placed on</p>
            <strong>{formatOrderDate(order)}</strong>
          </div>
          <div>
            <p className="label">Total amount</p>
            <strong>{formatCurrency(total)}</strong>
          </div>
        </div>

        <div className="customer-block">
          <h2>Delivery details</h2>
          <p>
            <strong>Address:</strong>{" "}
            {order.address ||
              order.shipping_address ||
              order.delivery_address ||
              "Address not available"}
          </p>
          <p>
            <strong>Customer:</strong>{" "}
            {order.customer_name || order.user_name || "Guest"}
          </p>
        </div>

        <div className="order-detail-items">
          <h2>Items</h2>
          {items.length === 0 ? (
            <p>No items in this order.</p>
          ) : (
            items.map((item) => (
              <div
                className="order-detail-item"
                key={item.id || `${item.product_id}-${item.quantity}`}
              >
                <div>
                  <h3>
                    {item.product_name ||
                      item.name ||
                      `Product #${item.product_id}`}
                  </h3>
                  <p>
                    Qty: {item.quantity} • {formatCurrency(item.price)} each
                  </p>
                </div>
                <strong>
                  {formatCurrency(
                    Number(item.price || 0) * Number(item.quantity || 0),
                  )}
                </strong>
              </div>
            ))
          )}
        </div>

        <div className="order-totals">
          <div>
            <span>Subtotal</span>
            <strong>{formatCurrency(subtotal)}</strong>
          </div>
          <div>
            <span>Shipping</span>
            <strong>{formatCurrency(shipping)}</strong>
          </div>
          <div className="grand-total">
            <span>Total</span>
            <strong>{formatCurrency(total)}</strong>
          </div>
        </div>
      </section>
    </main>
  );
}
