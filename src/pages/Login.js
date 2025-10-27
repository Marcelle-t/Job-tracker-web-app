//job-tracker\src\pages\Login.js
import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient'; // Correct import path
import { useNavigate } from 'react-router-dom'; // Import useNavigate for redirection
import './login.css'; // Correct import path

const Login = ({ setUserRole }) => { // Fixed parameter name (no space)
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState(''); // State for success message
  const navigate = useNavigate(); // Initialize useNavigate

  useEffect(() => {
    // Check if user is already logged in
    const storedEmail = localStorage.getItem('userEmail');
    if (storedEmail) {
      navigate('/profile'); // Redirect to profile if user is already logged in
    }
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    const { data, error } = await supabase
      .from('usersData')
      .select('*')
      .eq('email', email)
      .eq('password', password)
      .single();

    if (error) {
      setError('Invalid email or password');
      setSuccessMessage(''); // Clear success message on error
    } else {
      setUserRole(data.role); // Update user role in App.js
      localStorage.setItem('userEmail', email); // Store email in localStorage
      setSuccessMessage('Successfully logged in!'); // Set success message
      setError(''); // Clear error message
      console.log('Logged in:', data);
      setTimeout(() => {
        localStorage.removeItem('userEmail'); // Clear email after 30 minutes
        alert('Session expired. Please log in again.'); // Notify user
        navigate('/login'); // Redirect to login page
      }, 30 * 60 * 1000); // 30 minutes in milliseconds
      navigate('/profile'); // Redirect to profile page
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h1 className="login-title">Log In</h1>
  
        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="login-input"
            />
          </div>
  
          <div className="form-group">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="login-input"
            />
          </div>
  
          <button type="submit" className="login-button">Log In</button>
        </form>


  
        {error && <p className="error-message">{error}</p>}
        {successMessage && <p className="success-message">{successMessage}</p>}
      
        <p>
          <a href="/reset-password" className="forgot-password-link" style={{ color: 'white' }}>Forgot Password?</a>
        </p>

      </div>

      
    </div>
  );
  
};

export default Login; // Default export