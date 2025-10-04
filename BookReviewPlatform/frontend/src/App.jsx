import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Signup from './pages/Signup';
import Login from './pages/Login';
import BookList from './pages/BookList';
import BookDetails from './pages/BookDetails';
import AddEditBook from './pages/AddEditBook';
import Profile from './pages/Profile';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
export default function App() {
  const { user, logout } = useContext(AuthContext);
  return (
    <div>
      <nav style={{padding:12,background:'#fff',display:'flex',justifyContent:'space-between'}}>
        <div><Link to='/' style={{fontWeight:'bold'}}>BookReview</Link></div>
        <div>{user ? <><Link to='/add'>Add Book</Link> <Link to='/profile' style={{marginLeft:8}}>{user.name}</Link> <button onClick={logout} style={{marginLeft:8}}>Logout</button></> : <><Link to='/login'>Login</Link> <Link to='/signup' style={{marginLeft:8}}>Signup</Link></>}</div>
      </nav>
      <main style={{padding:20}}><Routes>
        <Route path='/' element={<BookList/>} />
        <Route path='/book/:id' element={<BookDetails/>} />
        <Route path='/signup' element={<Signup/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/add' element={<ProtectedRoute><AddEditBook/></ProtectedRoute>} />
        <Route path='/edit/:id' element={<ProtectedRoute><AddEditBook/></ProtectedRoute>} />
        <Route path='/profile' element={<ProtectedRoute><Profile/></ProtectedRoute>} />
      </Routes></main>
    </div>
  );
}
