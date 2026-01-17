import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AddMachineryForm = ({ onMachineryUpdate }) => {
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    availability: '',
    pricePerDay: '',
    image: null,
  });
  const [machineryList, setMachineryList] = useState([]);
  const [editId, setEditId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const formRef = useRef(null);

  const fetchMachinery = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/get-machinery');
      setMachineryList(res.data);
      if (onMachineryUpdate) onMachineryUpdate(res.data);
    } catch (err) {
      toast.error('Failed to fetch machinery!');
    }
  };

  useEffect(() => {
    fetchMachinery();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImageChange = (e) => {
    setFormData({ ...formData, image: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      if (formData[key]) data.append(key, formData[key]);
    });

    try {
      if (editId) {
        await axios.put(`http://localhost:5000/api/update-machinery/${editId}`, data);
        toast.success('Machinery updated successfully!');
        setEditId(null);
      } else {
        await axios.post('http://localhost:5000/api/add-machinery', data);
        toast.success('Machinery added successfully!');
      }
      setFormData({
        name: '',
        type: '',
        availability: '',
        pricePerDay: '',
        image: null,
      });
      fetchMachinery();
    } catch (err) {
      toast.error('Failed to submit machinery!');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (machinery) => {
    setEditId(machinery._id);
    setFormData({
      name: machinery.name,
      type: machinery.type,
      availability: machinery.availability,
      pricePerDay: machinery.pricePerDay,
      image: null, // Skip preloading image file
    });
    formRef.current.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    setIsLoading(true);
    try {
      await axios.delete(`http://localhost:5000/api/delete-machinery/${id}`);
      toast.success('Machinery deleted successfully!');
      fetchMachinery();
    } catch (err) {
      toast.error('Failed to delete machinery!');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      style={{
        padding: '30px',
        fontFamily: 'Arial, sans-serif',
        background: 'linear-gradient(135deg, #e3f2fd, #ffffff)',
        minHeight: '100vh',
        color: '#2C3E50',
      }}
    >
      <ToastContainer />
      <div
        ref={formRef}
        style={{
          maxWidth: '600px',
          margin: '0 auto 40px',
          background: '#ffffff',
          padding: '30px',
          borderRadius: '10px',
          boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
        }}
      >
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>
          {editId ? 'Update Machinery' : 'Add Machinery'}
        </h2>
        <form onSubmit={handleSubmit}>
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <label>Type:</label>
          <input
            type="text"
            name="type"
            value={formData.type}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <label>Availability:</label>
          <input
            type="text"
            name="availability"
            value={formData.availability}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <label>Price Per Day:</label>
          <input
            type="number"
            name="pricePerDay"
            value={formData.pricePerDay}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <label>Image:</label>
          <input type="file" onChange={handleImageChange} style={inputStyle} />
          <button
            type="submit"
            disabled={isLoading}
            style={{
              backgroundColor: '#1976d2',
              color: '#fff',
              padding: '10px 20px',
              border: 'none',
              borderRadius: '5px',
              marginTop: '15px',
              cursor: 'pointer',
              width: '100%',
              fontWeight: 'bold',
              fontSize: '1em',
            }}
          >
            {isLoading ? 'Submitting...' : editId ? 'Update Machinery' : 'Add Machinery'}
          </button>
        </form>
      </div>

      <h3 style={{ textAlign: 'center', marginBottom: '20px', fontSize: '1.8em' }}>
        Machinery List
      </h3>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '20px',
        }}
      >
        {machineryList.map((item) => (
          <div
            key={item._id}
            style={{
              background: '#ffffff',
              padding: '20px',
              borderRadius: '10px',
              boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
              textAlign: 'center',
            }}
          >
            <h4>{item.name}</h4>
            <p><strong>Type:</strong> {item.type}</p>
            <p><strong>Availability:</strong> {item.availability}</p>
            <p><strong>Price Per Day:</strong> ₹{item.pricePerDay}</p>
            <div style={{ margin: '10px 0' }}>
              {item.image && (
                <img
                  src={`http://localhost:5000/uploads/${item.image}`}
                  alt={item.name}
                  style={{ width: '100%', borderRadius: '8px', objectFit: 'cover' }}
                />
              )}
            </div>
            <button
              onClick={() => handleEdit(item)}
              style={editButtonStyle}
            >
              Edit
            </button>
            <button
              onClick={() => handleDelete(item._id)}
              style={deleteButtonStyle}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const inputStyle = {
  width: '100%',
  padding: '10px',
  marginBottom: '15px',
  border: '1px solid #ccc',
  borderRadius: '5px',
  fontSize: '1em',
};

const editButtonStyle = {
  backgroundColor: '#28a745',
  color: '#fff',
  padding: '8px 16px',
  border: 'none',
  borderRadius: '5px',
  marginRight: '10px',
  cursor: 'pointer',
};

const deleteButtonStyle = {
  backgroundColor: '#dc3545',
  color: '#fff',
  padding: '8px 16px',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer',
};

export default AddMachineryForm;
