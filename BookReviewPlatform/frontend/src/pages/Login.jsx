import React, { useState, useContext } from 'react';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
export default function Login() {
  const [form, setForm] = useState({ email:'', password:'' });
  const { login } = useContext(AuthContext);
  const nav = useNavigate();
  const handle = async (e) => {
    e.preventDefault();
    try { const res = await API.post('/auth/login', form); login(res.data.user, res.data.token); nav('/'); } catch (err) { alert(err.response?.data?.message || 'Error'); }
  };
  return (<div style={{maxWidth:480,margin:'20px auto',background:'#fff',padding:16}}><h2>Login</h2><form onSubmit={handle}><input placeholder='Email' value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required /><br/><input type='password' placeholder='Password' value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required /><br/><button type='submit'>Login</button></form></div>);
}
