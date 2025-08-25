import React from 'react';
// The Fix is in this line! We import 'BrowserRouter' and rename it to 'Router'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; 

import LoginPage from './Pages/Login/LoginPage';
import RegisterPage from './Pages/Register/RegisterPage';
// import HomePage from './pages/HomePage';
import './App.css';

function App() {
  return (
    // Now, React knows that <Router> refers to the BrowserRouter component
    <Router> 
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        {/* It's good practice to have the most general path at the end */}
        {/* <Route path="/" element={<HomePage />} /> */}
      </Routes>
    </Router>
  );
}

export default App;