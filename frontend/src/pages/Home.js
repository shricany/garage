import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { garageService } from '../services/garageService';
import './Home.css';

const Home = () => {
  const [location, setLocation] = useState(null);
  const [nearbyGarages, setNearbyGarages] = useState([]);

  useEffect(() => {
    // Get user's current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation({ lat: latitude, lng: longitude });
          
          // Fetch nearby garages
          garageService.getNearbyGarages(latitude, longitude)
            .then(setNearbyGarages)
            .catch(console.error);
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    }
  }, []);

  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <h1>Find the Best Garage Services Near You</h1>
          <p>Book professional car and bike services with just a few clicks</p>
          <Link to="/garages" className="btn btn-primary btn-large">
            Find Garages
          </Link>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>Why Choose Us?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>Location-Based Search</h3>
              <p>Find garages within 5km of your location</p>
            </div>
            <div className="feature-card">
              <h3>Easy Booking</h3>
              <p>Book services and time slots online</p>
            </div>
            <div className="feature-card">
              <h3>Secure Payments</h3>
              <p>Multiple payment options available</p>
            </div>
            <div className="feature-card">
              <h3>Real-time Tracking</h3>
              <p>Track your booking status in real-time</p>
            </div>
          </div>
        </div>
      </section>

      {nearbyGarages.length > 0 && (
        <section className="nearby-garages">
          <div className="container">
            <h2>Nearby Garages</h2>
            <div className="garage-grid">
              {nearbyGarages.slice(0, 3).map(garage => (
                <div key={garage.id} className="garage-card">
                  <h3>{garage.name}</h3>
                  <p>{garage.address}</p>
                  <p>Rating: {garage.avg_rating || 'N/A'}</p>
                  <p>Distance: {garage.distance?.toFixed(1)} km</p>
                  <Link to={`/garage/${garage.id}`} className="btn btn-primary">
                    View Details
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;