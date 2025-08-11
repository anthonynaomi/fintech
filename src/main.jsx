import { BrowserRouter, Routes, Route } from 'react-router-dom';
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import Navbar from './components/navbar';
import Mouse from './components/mouse';
import Footer from './components/footer';
import './index.css'; 
import Contact from './pages/contact';
import About from './pages/about'; // Import About page
import Login from './pages/login'; // Import Login page
import Create from './pages/create'; // Import Create page
import Account from './pages/account';
import { StrictMode } from 'react';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<App />} />
            <Route path="/navbar" element={<Navbar />} />
            <Route path="/footer" element={<Footer />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
            <Route path="/create" element={<Create />} />
            <Route path="/account" element={<Account />} />

            {/* Add more routes as needed */}
        </Routes>
    
    
    
    </BrowserRouter>
);
