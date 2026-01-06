import { createRoot } from 'react-dom/client'
import React from 'react'
import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import Header from './homepage/Header'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import SignupPage from './pages/signup'
import ResumePage from './resume-page/resume-page'
import AnalyzedResume from './resume-page/analyzed-resume'
import Login from './login/login'
import axios from 'axios'

function App() {
  const [user, setUser] = useState(null);
  
  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('token'); 
      if (token) {
        try {
          const res = await axios.get('/api/users/me', {
            headers: {
              Authorization: `Bearer ${token}`
            }
          });
          setUser(res.data);
        } catch (err) {
          setError(err.response?.data?.message || 'An error occurred');
          localStorage.removeItem('token');
          setUser(null);
        }
      }
    }
    fetchUser();
  }, []);

  return (
    <React.StrictMode>
      <BrowserRouter>
        <Header  user={user} setUser={setUser} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<SignupPage setUser={setUser} />} />
          <Route path="/login" element={<Login setUser={setUser} />} />

          <Route path="/upload" element={<ResumePage user={user} />} />
          <Route path="/Analyzed-Resume" element={<AnalyzedResume />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </React.StrictMode>
  );
}

createRoot(document.getElementById('root')).render(<App />);

