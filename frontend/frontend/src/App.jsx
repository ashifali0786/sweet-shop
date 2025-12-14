import React, { useState } from 'react';
import { Routes, Route, Navigate, Link } from 'react-router-dom';
import Home from './pages/home';
import Login from './pages/login';
import Register from './pages/register';
import Admin from './pages/admin';

export default function App() {
  const [user, setUser] = useState(null);

  return (
    <div>
      <header style={{ padding: 12, borderBottom: '1px solid #ddd' }}>
        <h2>Sweet Shop</h2>
        <nav style={{ display: 'flex', gap: 10 }}>
          {!user && <Link to="/login">Login</Link>}
          {!user && <Link to="/register">Register</Link>}
          {user && <Link to="/">Home</Link>}
          {user?.role === 'admin' && <Link to="/admin">Admin</Link>}
        </nav>
      </header>

      <main style={{ padding: 12 }}>
        <Routes>
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={user ? <Home user={user} /> : <Navigate to="/login" />} />
          <Route
            path="/admin"
            element={user?.role === 'admin' ? <Admin /> : <Navigate to="/" />}
          />
        </Routes>
      </main>
    </div>
  );
}
