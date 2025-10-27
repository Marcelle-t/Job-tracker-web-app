// src/components/Footer.js
import React from 'react';
import './Footer.css';
// Only import what you need
// import { Link, useNavigate } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Job Tracker Assistant. All rights reserved.</p>
        <div className="social-icons">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer"><i className="fa fa-github"></i></a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><i className="fa fa-linkedin"></i></a>
          <a href="https://monster.com" target="_blank" rel="noopener noreferrer"><i className="fa fa-briefcase"></i></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;