import React from 'react';

export default function FlowerCard({ flower, onOpen, onAdd }){
  return (
    <div className="card">
      <img src={flower.image || 'https://via.placeholder.com/300x200?text=Flower'} alt={flower.name} />
      <h3>{flower.name}</h3>
      <p>{flower.description}</p>
      <p><strong>KES {flower.price}</strong> • Stock: {flower.stock}</p>
      <div style={{display:'flex', gap:8}}>
        <button className="button" onClick={onOpen}>View</button>
        <button className="button" onClick={onAdd}>Add</button>
      </div>
    </div>
  );
}
