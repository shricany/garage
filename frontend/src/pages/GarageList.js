import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { garageService } from '../services/garageService';
import './GarageList.css';

const GarageList = () => {
  const [garages, setGarages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    vehicleType: '',
    priceRange: '',
    rating: '',
    availability: ''
  });

  useEffect(() => {
    loadGarages();
  }, []);

  const loadGarages = async (searchParams = {}) => {
    try {
      const data = await garageService.searchGarages(searchParams);
      console.log('Garages found:', data);
      setGarages(data);
      setLoading(false);
    } catch (error) {
      console.error('Error loading garages:', error);
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  if (loading) {
    return <div className="loading">Loading garages...</div>;
  }

  return (
    <div className="garage-list-page">
      <div className="container">
        <h1>Find Garages Near You</h1>
        
        <div className="filters">
          <input
            type="text"
            placeholder="Search by city"
            value={filters.city || ''}
            onChange={(e) => {
              const newFilters = { ...filters, city: e.target.value };
              setFilters(newFilters);
              loadGarages(newFilters);
            }}
          />
          
          <select 
            name="state" 
            value={filters.state || ''} 
            onChange={(e) => {
              const newFilters = { ...filters, state: e.target.value };
              setFilters(newFilters);
              loadGarages(newFilters);
            }}
          >
            <option value="">All States</option>
            <option value="Delhi">Delhi</option>
            <option value="Maharashtra">Maharashtra</option>
            <option value="Karnataka">Karnataka</option>
            <option value="Tamil Nadu">Tamil Nadu</option>
            <option value="Gujarat">Gujarat</option>
            <option value="Rajasthan">Rajasthan</option>
            <option value="Uttar Pradesh">Uttar Pradesh</option>
            <option value="West Bengal">West Bengal</option>
          </select>
          
          <input
            type="text"
            placeholder="Pincode"
            value={filters.pincode || ''}
            onChange={(e) => {
              const newFilters = { ...filters, pincode: e.target.value };
              setFilters(newFilters);
              loadGarages(newFilters);
            }}
            maxLength="6"
          />
        </div>

        <div className="garage-list">
          {garages.length === 0 ? (
            <div>
              <p>No garages found in your area.</p>
              <p><small>Check browser console for errors or try refreshing the page.</small></p>
            </div>
          ) : (
            garages.map(garage => (
              <div key={garage._id} className="garage-item">
                <div className="garage-info">
                  <h3>{garage.name}</h3>
                  <p className="address">{garage.address}</p>
                  <div className="garage-meta">
                    <span className="rating">
                      ⭐ N/A
                    </span>
                    <span className="distance">
                      📍 Delhi area
                    </span>
                    {garage.is24x7 && <span className="badge">24x7</span>}
                  </div>
                </div>
                <div className="garage-actions">
                  <Link to={`/garage/${garage._id}`} className="btn btn-primary">
                    View Details
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default GarageList;