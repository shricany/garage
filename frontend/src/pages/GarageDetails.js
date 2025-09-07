import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { garageService } from '../services/garageService';

const GarageDetails = () => {
  const { id } = useParams();
  const [garage, setGarage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadGarageDetails();
  }, [id]);

  const loadGarageDetails = async () => {
    try {
      console.log('Loading garage with ID:', id);
      const data = await garageService.getGarageDetails(id);
      console.log('Garage data received:', data);
      setGarage(data);
    } catch (error) {
      console.error('Error loading garage details:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!garage) return <div>Garage not found</div>;

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1>{garage.name}</h1>
      <p>{garage.description}</p>
      <p><strong>Address:</strong> {garage.address}</p>
      <p><strong>Phone:</strong> {garage.phone}</p>
      <p><strong>Rating:</strong> {garage.avg_rating?.toFixed(1) || 'N/A'}</p>
      
      <h3>Services</h3>
      <div style={{ display: 'grid', gap: '1rem', marginBottom: '2rem' }}>
        {garage.services?.map(service => (
          <div key={service._id} className="card">
            <h4>{service.name}</h4>
            <p>{service.description}</p>
            <p><strong>Price:</strong> ₹{service.price}</p>
          </div>
        ))}
      </div>
      
      <Link to={`/booking/${garage._id}`} className="btn btn-primary">
        Book Service
      </Link>
    </div>
  );
};

export default GarageDetails;