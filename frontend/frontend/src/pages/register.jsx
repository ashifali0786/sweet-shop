import React, { useState } from 'react';
import { register } from '../api/auth';

export default function Register() {
  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [msg,setMsg]=useState('');

  const submit=async(e)=>{
    e.preventDefault();
    try {
      const res = await register(name,email,password);
      setMsg('registered. now login');
    } catch(err) {
      setMsg(err.error || 'failed');
    }
  };

  return (
    <form onSubmit={submit} style={{ maxWidth:320 }}>
      <h3>Register</h3>
      <input placeholder="name" value={name} onChange={e=>setName(e.target.value)}/><br/>
      <input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)}/><br/>
      <input placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)}/><br/>
      <button type="submit">register</button>
      <div>{msg}</div>
    </form>
  );
}
