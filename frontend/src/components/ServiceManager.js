import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const ServiceManager = ({ garage, onServicesUpdate }) => {
  const [services, setServices] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newService, setNewService] = useState({
    name: '',
    description: '',
    price: '',
    vehicleTypes: []
  });

  useEffect(() => {
    loadServices();
  }, [garage]);

  const loadServices = async () => {
    try {
      const response = await axios.get(`/api/garages/${garage._id}`);
      setServices(response.data.services || []);
    } catch (error) {
      console.error('Error loading services:', error);
    }
  };

  const handleAddService = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post(`/api/garages/${garage._id}/services`, newService, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      toast.success('Service added successfully');
      setNewService({ name: '', description: '', price: '', vehicleTypes: [] });
      setShowAddForm(false);
      loadServices();
      onServicesUpdate();
    } catch (error) {
      toast.error('Failed to add service');
    }
  };

  const handleDeleteService = async (serviceId) => {
    if (!window.confirm('Are you sure you want to delete this service?')) return;
    
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`/api/garages/${garage._id}/services/${serviceId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      toast.success('Service deleted successfully');
      loadServices();
      onServicesUpdate();
    } catch (error) {
      toast.error('Failed to delete service');
    }
  };

  const handleVehicleTypeChange = (type) => {
    setNewService(prev => ({
      ...prev,
      vehicleTypes: prev.vehicleTypes.includes(type)
        ? prev.vehicleTypes.filter(t => t !== type)
        : [...prev.vehicleTypes, type]
    }));
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h4>Current Services ({services.length})</h4>
        <button 
          className="btn btn-primary"
          onClick={() => setShowAddForm(!showAddForm)}
        >
          {showAddForm ? 'Cancel' : 'Add Service'}
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleAddService} style={{ 
          border: '1px solid #ddd', 
          padding: '1rem', 
          borderRadius: '5px',
          marginBottom: '1rem',
          backgroundColor: '#f8f9fa'
        }}>
          <div className="form-group">
            <label>Service Name</label>
            <input
              type="text"
              value={newService.name}
              onChange={(e) => setNewService({...newService, name: e.target.value})}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Description</label>
            <textarea
              value={newService.description}
              onChange={(e) => setNewService({...newService, description: e.target.value})}
              rows="2"
            />
          </div>
          
          <div className="form-group">
            <label>Price (₹)</label>
            <input
              type="number"
              value={newService.price}
              onChange={(e) => setNewService({...newService, price: e.target.value})}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Vehicle Types</label>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <label>
                <input
                  type="checkbox"
                  checked={newService.vehicleTypes.includes('car')}
                  onChange={() => handleVehicleTypeChange('car')}
                />
                Car
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={newService.vehicleTypes.includes('bike')}
                  onChange={() => handleVehicleTypeChange('bike')}
                />
                Bike
              </label>
            </div>
          </div>
          
          <button type="submit" className="btn btn-success">Add Service</button>
        </form>
      )}

      <div className="services-list">
        {services.length === 0 ? (
          <p>No services added yet.</p>
        ) : (
          services.map(service => (
            <div key={service._id} style={{
              border: '1px solid #ddd',
              padding: '1rem',
              margin: '0.5rem 0',
              borderRadius: '5px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <h5>{service.name}</h5>
                <p>{service.description}</p>
                <p><strong>Price:</strong> ₹{service.price}</p>
                <p><strong>Vehicle Types:</strong> {service.vehicleTypes?.join(', ')}</p>
              </div>
              <button 
                className="btn btn-danger"
                onClick={() => handleDeleteService(service._id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ServiceManager;