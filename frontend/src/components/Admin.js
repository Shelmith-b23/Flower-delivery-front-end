import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Admin() {
  const [flowers, setFlowers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    image_url: "",
  });

  const fetchFlowers = () => {
    api.get("/flowers").then((res) => setFlowers(res.data));
  };

  useEffect(() => {
    fetchFlowers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/flowers", form);
    fetchFlowers();
  };

  return (
    <div className="p-6">
      <h1 className="text-xl mb-3">Admin Dashboard</h1>

      <form onSubmit={handleSubmit} className="border p-4 rounded mb-6">
        <h2 className="text-lg mb-3">Add New Flower</h2>

        <input
          type="text"
          placeholder="Name"
          className="border p-2 w-full mb-2"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <textarea
          placeholder="Description"
          className="border p-2 w-full mb-2"
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <input
          type="number"
          placeholder="Price"
          className="border p-2 w-full mb-2"
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
        <input
          type="text"
          placeholder="Image URL"
          className="border p-2 w-full mb-2"
          onChange={(e) => setForm({ ...form, image_url: e.target.value })}
        />

        <button className="px-6 py-2 bg-green-600 text-white rounded">
          Add Flower
        </button>
      </form>

      <h2 className="text-lg mb-3">All Flowers</h2>

      {flowers.map((flower) => (
        <div key={flower.id} className="border p-3 mb-2 rounded">
          <h3>{flower.name}</h3>
          <p>KES {flower.price}</p>
        </div>
      ))}
    </div>
  );
}
