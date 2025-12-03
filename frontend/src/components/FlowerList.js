import React from 'react';
import FlowerCard from './FlowerCard';

export default function FlowerList({ flowers, onOpen, onAdd }){
  return (
    <div>
      <h2>Flowers</h2>
      <div className="grid">
        {flowers.map(f=> <FlowerCard key={f.id} flower={f} onOpen={()=>onOpen(f)} onAdd={()=>onAdd(f)} />)}
      </div>
    </div>
  );
}
