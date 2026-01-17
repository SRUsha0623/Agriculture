import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const MachineryRentals = () => {
  const [machinery, setMachinery] = useState([]);
  const [rentedMachinery, setRentedMachinery] = useState([]);
  const [isLoadingId, setIsLoadingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedMachinery, setSelectedMachinery] = useState(null);

  useEffect(() => {
    fetchMachinery();
  }, []);

  const fetchMachinery = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/get-machinery');
      setMachinery(res.data);
    } catch (err) {
      toast.error('Failed to fetch machinery!');
    }
  };

  const handleRent = async (id) => {
    const machineryItem = machinery.find((item) => item._id === id);
    if (
      machineryItem.availability === 'Rented' ||
      machineryItem.availability === 'Not Available'
    ) {
      return toast.info(
        `Sorry, ${machineryItem.name} is currently not available!`
      );
    }
    setSelectedMachinery(machineryItem);
    setShowConfirm(true);
  };

  const confirmRent = async () => {
    const id = selectedMachinery._id;
    setIsLoadingId(id);
    setShowConfirm(false);
    try {
      const rentedAt = new Date();
      const rentedInfo = { ...selectedMachinery, rentedAt };

      setRentedMachinery((prev) => [...prev, rentedInfo]);
      setMachinery((prev) =>
        prev.map((item) =>
          item._id === id ? { ...item, availability: 'Rented' } : item
        )
      );

      await axios.put(`http://localhost:5000/api/update-machinery/${id}`, {
        availability: 'Rented',
      });

      toast.success(`Successfully rented: ${selectedMachinery.name}`);
    } catch (err) {
      toast.error('Failed to rent machinery!');
    } finally {
      setIsLoadingId(null);
      setSelectedMachinery(null);
    }
  };

  const filteredMachinery = machinery
    .filter((item) => item.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => {
      if (sortOrder === 'asc') return a.pricePerDay - b.pricePerDay;
      if (sortOrder === 'desc') return b.pricePerDay - a.pricePerDay;
      return 0;
    });

  return (
    <div
      style={{
        padding: '20px',
        fontFamily: 'Arial, sans-serif',
        background: 'linear-gradient(135deg, #f5f5f5 0%, #ffffff 100%)', // Modern gradient background
        color: '#333',
        minHeight: '100vh',
      }}
    >
      <h2
        style={{
          textAlign: 'center',
          marginBottom: '20px',
          color: '#2C3E50',
          fontSize: '2.5em',
          fontWeight: '600',
        }}
      >
        Available Machinery
      </h2>

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          marginBottom: '20px',
          gap: '10px',
        }}
      >
        <input
          type="text"
          placeholder="Search machinery..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: '10px',
            width: '200px',
            border: '1px solid #ddd',
            borderRadius: '5px',
            backgroundColor: '#fff',
            color: '#333',
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
          }}
        />
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          style={{
            padding: '10px',
            width: '150px',
            border: '1px solid #ddd',
            borderRadius: '5px',
            backgroundColor: '#fff',
            color: '#333',
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
          }}
        >
          <option value="">Sort by Price</option>
          <option value="asc">Low to High</option>
          <option value="desc">High to Low</option>
        </select>
      </div>

      <ToastContainer />

      {filteredMachinery.length === 0 && (
        <p style={{ textAlign: 'center', color: '#888' }}>
          No machinery available at the moment.
        </p>
      )}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '20px',
        }}
      >
        {filteredMachinery.map(
          ({ _id, name, type, availability, pricePerDay, image }) => (
            <div
              key={_id}
              style={{
                border: '1px solid #ddd',
                padding: '15px',
                borderRadius: '10px',
                boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                textAlign: 'center',
                transition: 'all 0.3s ease',
                backgroundColor: '#fff',
                fontFamily: 'Arial, sans-serif',
              }}
            >
              <h4
                style={{
                  color: 'rgba(0, 0, 0, 0.7)',
                  fontSize: '1.5em',
                  fontWeight: '600',
                  letterSpacing: '1px',
                  marginBottom: '10px',
                }}
              >
                {name}
              </h4>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '5px',
                  textAlign: 'left',
                  marginTop: '15px',
                  color: '#7f8c8d',
                }}
              >
                <p style={{ fontWeight: '500' }}>
                  <strong>Type:</strong> {type}
                </p>
                <p style={{ fontWeight: '500' }}>
                  <strong>Availability:</strong> {availability}
                </p>
                <p style={{ fontWeight: '500' }}>
                  <strong>Price Per Day:</strong> ₹{pricePerDay}
                </p>
              </div>
              {image && (
                <div
                  style={{
                    width: '100%',
                    height: '250px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginBottom: '10px',
                    overflow: 'hidden',
                  }}
                >
                  <img
                    loading="lazy"
                    onError={(e) => {
                      e.target.src = '/placeholder.png';
                    }}
                    src={`http://localhost:5000/uploads/${image}`}
                    alt={name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      transition: 'transform 0.3s ease',
                    }}
                  />
                </div>
              )}
              <button
                onClick={() => handleRent(_id)}
                style={{
                  padding: '10px 20px',
                  marginTop: '10px',
                  backgroundColor:
                    availability === 'Rented' || availability === 'Not Available'
                      ? '#ccc'
                      : '#28a745',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '5px',
                  cursor:
                    availability === 'Rented' || availability === 'Not Available'
                      ? 'not-allowed'
                      : 'pointer',
                  fontSize: '16px',
                  fontWeight: '500',
                  transition: 'background-color 0.3s ease',
                }}
                disabled={availability === 'Rented' || availability === 'Not Available' || isLoadingId === _id}
              >
                {isLoadingId === _id
                  ? 'Processing...'
                  : availability === 'Rented' || availability === 'Not Available'
                  ? 'Not Available'
                  : 'Rent'}
              </button>
            </div>
          )
        )}
      </div>

      {/* Custom Confirm Dialog */}
      {showConfirm && selectedMachinery && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 999,
          }}
        >
          <div
            style={{
              background: '#fff',
              padding: '30px',
              borderRadius: '10px',
              boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
              width: '300px',
              textAlign: 'center',
            }}
          >
            <h4 style={{ color: '#2C3E50', fontWeight: '600' }}>Confirm Rental</h4>
            <p style={{ color: '#7f8c8d' }}>
              Do you want to rent <strong>{selectedMachinery.name}</strong>?
            </p>
            <div style={{ marginTop: '20px' }}>
              <button
                onClick={confirmRent}
                style={{
                  padding: '8px 16px',
                  backgroundColor: '#28a745',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '5px',
                  marginRight: '10px',
                  cursor: 'pointer',
                  fontWeight: '500',
                }}
              >
                Yes
              </button>
              <button
                onClick={() => {
                  setShowConfirm(false);
                  setSelectedMachinery(null);
                }}
                style={{
                  padding: '8px 16px',
                  backgroundColor: '#dc3545',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontWeight: '500',
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Rented Machinery Summary */}
      {rentedMachinery.length > 0 && (
        <div style={{ marginTop: '30px' }}>
          <h3 style={{ color: '#2C3E50', fontWeight: '600' }}>Rented Machinery:</h3>
          <ul>
            {rentedMachinery.map((item, index) => (
              <li key={index} style={{ marginBottom: '10px' }}>
                <h4>{item.name}</h4>
                <p>Price Per Day: ₹{item.pricePerDay}</p>
                <p>Rented At: {new Date(item.rentedAt).toLocaleString()}</p>
              </li>
            ))}
          </ul>
          <hr style={{ margin: '20px 0' }} />
        </div>
      )}
    </div>
  );
};

export default MachineryRentals;
