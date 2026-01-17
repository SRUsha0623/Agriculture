import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const EditMachineryForm = () => {
  const { machineryId } = useParams();
  const navigate = useNavigate();
  const [machinery, setMachinery] = useState({
    name: '',
    type: '',
    availability: '',
    pricePerDay: '',
    image: null,
  });

  useEffect(() => {
    axios
      .get(`/api/get-machinery/${machineryId}`)
      .then((response) => {
        setMachinery(response.data);
      })
      .catch((error) => {
        console.error('Error fetching machinery details:', error);
      });
  }, [machineryId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setMachinery((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('name', machinery.name);
    formData.append('type', machinery.type);
    formData.append('availability', machinery.availability);
    formData.append('pricePerDay', machinery.pricePerDay);
    if (machinery.image) {
      formData.append('image', machinery.image);
    }

    axios
      .put(`/api/update-machinery/${machineryId}`, formData)
      .then((response) => {
        console.log('Machinery updated:', response.data);
        navigate('/dashboard');
      })
      .catch((error) => {
        console.error('Error updating machinery:', error);
      });
  };

  return (
    <div>
      <h2>Edit Machinery</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          value={machinery.name}
          onChange={handleChange}
          placeholder="Machinery Name"
        />
        <input
          type="text"
          name="type"
          value={machinery.type}
          onChange={handleChange}
          placeholder="Machinery Type"
        />
        <input
          type="text"
          name="availability"
          value={machinery.availability}
          onChange={handleChange}
          placeholder="Availability"
        />
        <input
          type="number"
          name="pricePerDay"
          value={machinery.pricePerDay}
          onChange={handleChange}
          placeholder="Price Per Day"
        />
        <input
          type="file"
          name="image"
          onChange={(e) => setMachinery({ ...machinery, image: e.target.files[0] })}
        />
        <button type="submit">Update Machinery</button>
      </form>
    </div>
  );
};

export default EditMachineryForm;
