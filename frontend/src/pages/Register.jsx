import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'


export default function Register({ setUser }){
const [form, setForm] = useState({ name:'', email:'', password:'', role:'user' });
const nav = useNavigate();
const submit = async (e)=>{
e.preventDefault();
const res = await fetch('http://localhost:5000/api/auth/register',{
method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(form)
});
const data = await res.json();
if (data.token) {
localStorage.setItem('token', data.token);
localStorage.setItem('user', JSON.stringify(data.user));
setUser(data.user);
nav('/');
} else alert(data.message || 'Registration failed');
}
return (
<form onSubmit={submit} className="max-w-sm">
<h2>Register</h2>
<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Name" />
<input value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="Email" />
<input type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="Password" />
<select value={form.role} onChange={e=>setForm({...form,role:e.target.value})}>
<option value="user">User</option>
<option value="admin">Admin</option>
</select>
<button type="submit">Register</button>
</form>
)
}