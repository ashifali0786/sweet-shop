import React, { useState } from 'react';
import { login } from '../api/auth';

export default function Login({ setUser }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await login(email, password);
      setUser(res.user);
      setMsg('logged in');
    } catch (err) {
      setMsg(err.error || 'login failed');
    }
  };

  return (
    <form onSubmit={submit} style={{ maxWidth: 320 }}>
      <h3>Login</h3>
      <input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} /><br />
      <input placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} /><br />
      <button type="submit">login</button>
      <div>{msg}</div>
    </form>
  );
}
