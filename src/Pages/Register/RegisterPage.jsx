import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './RegisterPage.css'; // We can reuse the same CSS

const RegisterPage = () => {
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleRegister = (e) => {
        e.preventDefault();
        // --- API call will go here later ---
        console.log('Registering with:', { email, phoneNumber, password });
        
        // For now, we'll just navigate to login page after registration
        navigate('/login');
    };

    return (
        <div className="auth-container">
            <div className="auth-form-wrapper">
                <div className="auth-header">
                    <Link to="/login" className="auth-link">Back</Link>
                    <Link to="/" className="auth-link">Home</Link>
                </div>
                <form className="auth-form" onSubmit={handleRegister}>
                    <h2>Register</h2>
                    
                    <div className="form-group">
                        <label htmlFor="email">Email address</label>
                        <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </div>

                    {/* Added Phone Number Field */}
                    <div className="form-group">
                        <label htmlFor="phoneNumber">Phone Number</label>
                        <input type="tel" id="phoneNumber" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} required />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    </div>
                    
                    <div className="form-options">
                        <label>
                            <input type="checkbox" /> Remember me
                        </label>
                    </div>

                    <button type="submit" className="auth-button">Register</button>

                    <p className="auth-redirect">
                        Already have an account? <Link to="/login">Sign-In</Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default RegisterPage;