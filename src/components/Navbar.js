// src/components/Navbar.js
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../pages/Logout'; // Adjust if needed!
import './Navbar.css';

const Navbar = ({ userRole }) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    const success = await logout();
    if (success) {
      localStorage.removeItem('userEmail');
      localStorage.removeItem('userRole');
      navigate('/login');
    }
  };

  const isLoggedIn = !!localStorage.getItem('userEmail');

  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* App Logo */}
        <div className="navbar-logo">
          <Link to="/">Job Tracker</Link>
        </div>

        {/* Navigation Links */}
        <nav className="navbar-links">
          {/* Links available to all users */}
          <Link to="/" className="nav-link">Home</Link>
          

          {/* If logged in... */}
          {isLoggedIn ? (
            <>
              {/* Student view */}
              {userRole === 'student' && (
                <>
                  <Link to="/applications" className="nav-link">Applications</Link>
                  <Link to="/add-job" className="nav-link">Add Job</Link>
                  <Link to="/profile" className="nav-link">Profile</Link>
                  <Link to="/Help" className="nav-link">Help</Link>
                  <Link to="/MyProfile" className="nav-link">Exiting Jobs</Link>
                </>
              )}

              {/* Staff view */}
              {userRole === 'staff' && (
                <>
                  <Link to="/profile" className="nav-link">Profile</Link>
                  <Link to="/student-lookup" className="nav-link">Student Lookup</Link>
                  <Link to="/Help" className="nav-link">Help</Link>
                </>
              )}

              {/* Admin view */}
              {userRole === 'admin' && (
                <>
                  <Link to="/profile" className="nav-link">Profile</Link>
                  <Link to="/analytics" className="nav-link">Analytics</Link>
                  <Link to="/Help" className="nav-link">Help</Link>
                </>
              )}

              {/* Log Out Button */}
              <button className="logout-button" onClick={handleLogout}>Log Out</button>
            </>
          ) : (
            // If NOT logged in
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/signup" className="nav-link">Sign Up</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
