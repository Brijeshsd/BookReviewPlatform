import React, { useEffect, useState, useContext } from 'react';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';
export default function Profile(){ const { user } = useContext(AuthContext); const [myBooks,setMyBooks]=useState([]); const [myReviews,setMyReviews]=useState([]);
  useEffect(()=>{ if (!user) return; API.get('/books?page=1').then(async res=>{ setMyBooks(res.data.books.filter(b=>b.addedBy && b.addedBy._id===user.id)); const revs=[]; for(const b of res.data.books){ const rRes = await API.get(`/books/${b._id}`); rRes.data.reviews.forEach(r=>{ if(r.userId && r.userId._id===user.id) revs.push({...r, bookTitle: b.title}) }); } setMyReviews(revs); }).catch(()=>{}); },[user]);
  return (<div style={{maxWidth:800,margin:'0 auto'}}><h2>{user?.name}'s Profile</h2><h3>My Books</h3>{myBooks.length===0? <p>No books</p> : myBooks.map(b=><div key={b._id}>{b.title}</div>)}<h3>My Reviews</h3>{myReviews.length===0? <p>No reviews</p> : myReviews.map(r=><div key={r._id}>{r.bookTitle} — {r.rating}★</div>)}</div>); }
