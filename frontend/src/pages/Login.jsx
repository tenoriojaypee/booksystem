import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login({ setUser }){
  const [form, setForm] = useState({ email:'', password:'' });
  const nav = useNavigate();
  const submit = async (e)=>{
    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/auth/login',{
      method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(form)
    });
    const data = await res.json();
    if (data.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setUser(data.user);
      nav('/');
    } else alert(data.message || 'Login failed');
  }
  return (
    <form onSubmit={submit} className="max-w-sm">
      <h2>Login</h2>
      <input value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="Email" />
      <input type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="Password" />
      <button type="submit">Login</button>
    </form>
  )
}
