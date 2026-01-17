import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';

const Navbar = ({ role, setRole, handleLogout }) => {
  const navigate = useNavigate();

  return (
    <AppBar position="static" style={{ marginBottom: '20px', backgroundColor: '#4CAF50' }}>
      <Toolbar>
        {/* Home Button, Navigate to Dashboard based on Role */}
        <Button
          color="inherit"
          onClick={() => {
            if (role === 'Farmer') {
              navigate('/dashboard'); // Farmer Dashboard
            } else if (role === 'Owner') {
              navigate('/dashboard'); // Owner Dashboard
            } else {
              navigate('/'); // Default Home
            }
          }}
          style={{ marginRight: '10px' }}
        >
          Home
        </Button>

        {/* Conditional Buttons */}
        {role === 'Farmer' && (
          <Button
            color="inherit"
            component={Link}
            to="/machinery"
            style={{ marginRight: '10px' }}
          >
            View Machinery
          </Button>
        )}
        {role === 'Owner' && (
          <Button
            color="inherit"
            component={Link}
            to="/add-machinery"
            style={{ marginRight: '10px' }}
          >
            Add Machinery
          </Button>
        )}

        {/* Logout Button */}
        <Button color="inherit" onClick={handleLogout}>
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
