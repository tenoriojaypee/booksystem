import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AddBook({ user }){
  const [form, setForm] = useState({ title:'', author:'', description:'' });
  const nav = useNavigate();
  const submit = async (e)=>{
    e.preventDefault();
    const token = localStorage.getItem('token');
    if (!token) return alert('Please login');
    const res = await fetch('http://localhost:5000/api/books',{
      method:'POST', headers:{'Content-Type':'application/json','Authorization':`Bearer ${token}`}, body:JSON.stringify(form)
    });
    if (res.ok) { alert('Book added'); nav('/'); }
    else { const data = await res.json(); alert(data.message || 'Error'); }
  }
  if (!user || user.role !== 'admin') return <div>Forbidden. Only admin can add books.</div>
  return (
    <form onSubmit={submit} className="max-w-sm">
      <h2>Add Book</h2>
      <input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Title" />
      <input value={form.author} onChange={e=>setForm({...form,author:e.target.value})} placeholder="Author" />
      <textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Description" />
      <button type="submit">Add</button>
    </form>
  )
}
