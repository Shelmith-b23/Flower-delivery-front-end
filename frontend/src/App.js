import React, { useEffect, useState } from "react";
import { fetchFlowers } from "./api/axios";

function App() {
  const [flowers, setFlowers] = useState([]);

  useEffect(() => {
    const loadFlowers = async () => {
      try {
        const data = await fetchFlowers();
        setFlowers(data);
      } catch (error) {
        console.error("Failed to fetch flowers:", error);
      }
    };
    loadFlowers();
  }, []);

  return (
    <div className="app">
      <h1>Flower Shop</h1>
      <div className="grid">
        {flowers.map(flower => (
          <div key={flower.id} className="card">
            <img src={flower.image_url} alt={flower.name} />
            <h3>{flower.name}</h3>
            <p>{flower.description}</p>
            <p className="price">${flower.price}</p>
            <button className="button">Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
