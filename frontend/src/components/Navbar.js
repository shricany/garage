import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="navbar-brand">
          GarageMS
        </Link>
        
        <div className="navbar-menu">
          <Link to="/garages" className="navbar-link">Find Garages</Link>
          
          {user ? (
            <div className="navbar-user">
              {user.userType === 'garage_owner' && (
                <Link to="/dashboard" className="navbar-link">Dashboard</Link>
              )}
              <Link to="/profile" className="navbar-link">Profile</Link>
              <button onClick={handleLogout} className="btn btn-outline">
                Logout
              </button>
            </div>
          ) : (
            <div className="navbar-auth">
              <Link to="/login" className="navbar-link">Login</Link>
              <Link to="/register" className="btn btn-primary">Register</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;