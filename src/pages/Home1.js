// src/pages/Home.js
import React, { useEffect } from 'react';
import './Home.css';
import { Link } from 'react-router-dom';

const Home = () => {
  // Add the Font Awesome stylesheet to the document head
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css';
    document.head.appendChild(link);

    // Clean up function to remove the link when component unmounts
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  return (
    <div className="page-wrapper">
      {/* Hero Section */}
      <main className="hero-section">
        <h1 className="hero-title">Welcome to Your Job Tracker Assistant</h1>
        <p className="hero-subtitle">Track your job applications effortlessly.</p>
        
        <div className="button-group">
          <Link to="/login" className="primary-button">Log In</Link>
          <Link to="/signup" className="primary-button">Create Account</Link>
        </div>
      </main>
      
      {/* Info Section */}
      <section className="info-section">
        <h2 className="info-title">Stay Organized</h2>
        <p className="info-text">
          Manage your job applications, interviews, and offers in one place with ease and clarity.
        </p>
        <h2 className="info-title">Our Mission:</h2>
        <p className="info-text">
          To provide a centralized platform that helps students to manage their job applications
          and support universities with useful statistical data.
        </p>
      </section>
    </div>
  );
};

export default Home;