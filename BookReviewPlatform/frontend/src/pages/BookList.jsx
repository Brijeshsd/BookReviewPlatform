import React, { useEffect, useState } from 'react';
import API from '../services/api';
import { Link } from 'react-router-dom';
export default function BookList() {
  const [books,setBooks]=useState([]); const [page,setPage]=useState(1); const [pages,setPages]=useState(1);
  async function load(p=1){ const res = await API.get(`/books?page=${p}`); setBooks(res.data.books); setPage(res.data.page); setPages(res.data.pages); }
  useEffect(()=>{ load(1); },[]);
  return (<div style={{maxWidth:900,margin:'0 auto'}}><h1>Books</h1>{books.map(b=> (<div key={b._id} style={{background:'#fff',padding:12,marginBottom:8}}><Link to={`/book/${b._id}`}><strong>{b.title}</strong></Link><div>by {b.author}</div><div>{b.avgRating || '—'} ★ • {b.reviewCount} reviews</div></div>))}</div>);
}
