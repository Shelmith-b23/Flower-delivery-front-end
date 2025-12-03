import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart, clearCart } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (cart.length === 0)
    return (
      <div className="p-6">
        <h2>Your cart is empty</h2>
        <Link to="/">Go back shopping</Link>
      </div>
    );

  return (
    <div className="p-6">
      <h1 className="text-2xl mb-3">Your Cart</h1>

      {cart.map((item) => (
        <div key={item.id} className="border-b py-3 flex justify-between">
          <div>
            <h3>{item.name}</h3>
            <p>KES {item.price} × {item.qty}</p>
          </div>

          <button
            onClick={() => removeFromCart(item.id)}
            className="px-3 py-1 bg-red-600 text-white rounded"
          >
            Remove
          </button>
        </div>
      ))}

      <h2 className="text-xl mt-4">Total: KES {total}</h2>

      <Link to="/checkout">
        <button className="mt-4 px-6 py-2 bg-blue-600 text-white rounded">
          Checkout
        </button>
      </Link>

      <button
        onClick={clearCart}
        className="ml-3 px-6 py-2 bg-gray-600 text-white rounded"
      >
        Clear Cart
      </button>
    </div>
  );
}
