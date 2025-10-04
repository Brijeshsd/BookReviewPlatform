import React, { useEffect, useState, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';
export default function BookDetails() {
  const { id } = useParams(); const [book,setBook]=useState(null); const [reviews,setReviews]=useState([]);
  const [rating,setRating]=useState(5); const [text,setText]=useState(''); const { user } = useContext(AuthContext); const nav = useNavigate();
  async function load(){ const res = await API.get(`/books/${id}`); setBook(res.data.book); setReviews(res.data.reviews); }
  useEffect(()=>{ load(); },[id]);
  const submitReview = async (e) => { e.preventDefault(); try { await API.post('/reviews', { bookId: id, rating, reviewText: text }); setText(''); load(); } catch (err) { alert('Error'); } };
  const deleteReview = async (rId) => { if (!confirm('Delete review?')) return; try { await API.delete(`/reviews/${rId}`); load(); } catch (err){ alert('Error'); } };
  const deleteBook = async () => { if (!confirm('Delete book?')) return; try { await API.delete(`/books/${id}`); nav('/'); } catch (err){ alert('Error'); } };
  if (!book) return <div>Loading...</div>;
  return (<div style={{maxWidth:800,margin:'0 auto',background:'#fff',padding:16}}><h2>{book.title}</h2><div>by {book.author}</div><div>{book.genre} • {book.year}</div><div style={{float:'right'}}>{book.avgRating || '—'} ★ • {book.reviewCount} reviews</div><p>{book.description}</p>{user && book.addedBy && user.id === book.addedBy._id && (<div><Link to={`/edit/${book._id}`}>Edit</Link> <button onClick={deleteBook}>Delete</button></div>)}<hr/><h3>Reviews</h3>{reviews.length===0 && <p>No reviews yet</p>}{reviews.map(r=>(<div key={r._id} style={{border:'1px solid #ddd',padding:8,margin:6}}><strong>{r.userId?.name}</strong> <div>{r.rating} ★</div><div>{r.reviewText}</div>{user && user.id===r.userId?._id && <button onClick={()=>deleteReview(r._id)}>Delete</button>}</div>))}{user ? (<form onSubmit={submitReview}><select value={rating} onChange={e=>setRating(Number(e.target.value))}>{[5,4,3,2,1].map(n=> <option key={n} value={n}>{n} ★</option>)}</select><br/><textarea value={text} onChange={e=>setText(e.target.value)} /><br/><button type='submit'>Submit</button></form>) : (<p>Please <Link to='/login'>login</Link> to add a review.</p>)}</div>);
}
