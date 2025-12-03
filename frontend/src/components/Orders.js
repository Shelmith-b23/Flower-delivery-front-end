import { useState, useEffect } from "react";
import api from "../api/axios";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get("/orders").then((res) => setOrders(res.data));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl mb-3">My Orders</h1>

      {orders.map((order) => (
        <div key={order.id} className="border p-3 mb-3 rounded">
          <p>Order ID: {order.id}</p>
          <p>Status: {order.status}</p>
          <p>Total: KES {order.total}</p>
          <p>Placed On: {new Date(order.created_at).toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
}
