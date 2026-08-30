import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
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

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderApi
      .list()
      .then(setOrders)
      .catch((error) => alert(error.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="page-message">Loading orders...</div>;

  return (
    <main className="orders-page">
      <h1>My Orders</h1>
      {orders.length === 0 ? (
        <div className="page-message">You don't have any orders yet.</div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => {
            const items = Array.isArray(order.items) ? order.items : [];

            return (
              <article className="order-card" key={order.id}>
                <div className="order-header">
                  <div>
                    <strong>Order #{order.id}</strong>
                    <span>Status: {order.status}</span>
                    <span>Placed on: {formatOrderDate(order)}</span>
                  </div>
                  <div className="order-summary-meta">
                    <strong>
                      ₹{Number(order.total_amount ?? 0).toFixed(2)}
                    </strong>
                    <Link to={`/Orders/${order.id}`} className="link-button">
                      View details
                    </Link>
                  </div>
                </div>
                <div className="order-items">
                  {items.map((item) => (
                    <div key={item.id ?? `${item.product_id}-${item.quantity}`}>
                      <span>
                        Product #{item.product_id} × {item.quantity}
                      </span>
                      <span>₹{Number(item.price).toFixed(2)} each</span>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}
