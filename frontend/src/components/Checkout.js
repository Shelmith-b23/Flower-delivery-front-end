import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cart, clearCart } = useContext(CartContext);
  const [address, setAddress] = useState("");
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleCheckout = async () => {
    try {
      await api.post("/orders", {
        items: cart.map((c) => ({ flower_id: c.id, quantity: c.qty })),
        address,
        total,
      });

      clearCart();
      navigate("/orders");
    } catch (err) {
      alert("Checkout failed");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl">Checkout</h1>

      <div className="mt-4">
        <label>Delivery Address:</label>
        <input
          type="text"
          className="border p-2 w-full mt-2"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
      </div>

      <p className="text-lg mt-4">Total: KES {total}</p>

      <button
        onClick={handleCheckout}
        className="mt-4 px-6 py-2 bg-green-600 text-white rounded"
      >
        Confirm Order
      </button>
    </div>
  );
}
