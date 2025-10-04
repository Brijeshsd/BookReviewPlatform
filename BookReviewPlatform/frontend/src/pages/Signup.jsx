import React, { useState, useContext } from 'react';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
export default function Signup() {
  const [form, setForm] = useState({ name:'', email:'', password:'' });
  const { login } = useContext(AuthContext);
  const nav = useNavigate();
  const handle = async (e) => {
    e.preventDefault();
    try { const res = await API.post('/auth/signup', form); login(res.data.user, res.data.token); nav('/'); } catch (err) { alert(err.response?.data?.message || 'Error'); }
  };
  return (<div style={{maxWidth:480,margin:'20px auto',background:'#fff',padding:16}}><h2>Signup</h2><form onSubmit={handle}><input placeholder='Name' value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required /><br/><input placeholder='Email' value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required /><br/><input type='password' placeholder='Password' value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required /><br/><button type='submit'>Signup</button></form></div>);
}
