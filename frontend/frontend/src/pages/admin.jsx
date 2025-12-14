import React, { useState, useEffect } from 'react';
import { createSweet, deleteSweet, restockSweet, listSweets } from '../api/sweets';

export default function Admin() {
  const [sweets, setSweets] = useState([]);
  const [msg, setMsg] = useState('');

  useEffect(() => { refresh(); }, []);

  async function refresh() {
    setSweets(await listSweets());
  }

  async function remove(id) {
    await deleteSweet(id);
    refresh();
  }

  async function restock(id) {
    await restockSweet(id, 10);
    refresh();
  }

  return (
    <div>
      <h3>Admin Inventory</h3>
      {sweets.map(s => (
        <div key={s.id}>
          {s.name} (qty: {s.quantity})
          <button onClick={() => restock(s.id)}>Restock</button>
          <button onClick={() => remove(s.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
