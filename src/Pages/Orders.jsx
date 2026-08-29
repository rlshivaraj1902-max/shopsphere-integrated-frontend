import { useEffect, useState } from "react";
import { orderApi } from "../Services/api";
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
          {orders.map((order) => (
            <article className="order-card" key={order.id}>
              <div className="order-header">
                <div>
                  <strong>Order #{order.id}</strong>
                  <span>Status: {order.status}</span>
                </div>
                <strong>₹{Number(order.total_amount).toFixed(2)}</strong>
              </div>
              <div className="order-items">
                {order.items.map((item) => (
                  <div key={item.id}>
                    <span>
                      Product #{item.product_id} × {item.quantity}
                    </span>
                    <span>₹{Number(item.price).toFixed(2)} each</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
