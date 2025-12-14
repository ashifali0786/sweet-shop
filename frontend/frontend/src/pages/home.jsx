import React, { useEffect, useState } from 'react';
import { listSweets, searchSweets, purchaseSweet } from '../api/sweets';

export default function Home() {
  const [sweets, setSweets] = useState([]);
  const [query, setQuery] = useState('');
  const [msg, setMsg] = useState('');

  useEffect(() => { fetchAll(); }, []);

  async function fetchAll() {
    try {
      setSweets(await listSweets());
    } catch {
      setMsg('Failed to load sweets');
    }
  }

  async function handleSearch() {
    try {
      setSweets(await searchSweets({ name: query }));
    } catch {
      setMsg('Search failed');
    }
  }

  async function buy(id) {
    try {
      await purchaseSweet(id, 1);
      fetchAll();
    } catch {
      setMsg('Purchase failed');
    }
  }

  return (
    <div>
      <h3>Sweets</h3>
      <input placeholder="Search by name" value={query} onChange={e => setQuery(e.target.value)} />
      <button onClick={handleSearch}>Search</button>

      <div>{msg}</div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
        {sweets.map(s => (
          <div key={s.id} style={{ border: '1px solid #ccc', padding: 10 }}>
            <b>{s.name}</b>
            <div>{s.category}</div>
            <div>₹{(s.price_cents / 100).toFixed(2)}</div>
            <div>Qty: {s.quantity}</div>
            <button disabled={s.quantity === 0} onClick={() => buy(s.id)}>
              Purchase
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
