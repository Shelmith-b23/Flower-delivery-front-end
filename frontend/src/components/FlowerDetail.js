import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import { CartContext } from "../context/CartContext";

export default function FlowerDetail() {
  const { id } = useParams();
  const [flower, setFlower] = useState(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    api.get(`/flowers/${id}`).then((res) => setFlower(res.data));
  }, [id]);

  if (!flower) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl mb-3">{flower.name}</h1>
      <img
        src={flower.image_url}
        alt={flower.name}
        className="w-64 h-64 object-cover rounded"
      />
      <p className="mt-3">{flower.description}</p>
      <p className="text-xl font-semibold mt-3">KES {flower.price}</p>

      <button
        onClick={() => addToCart(flower)}
        className="mt-5 px-6 py-2 bg-green-600 text-white rounded"
      >
        Add to Cart
      </button>
    </div>
  );
}
