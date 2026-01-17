import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api'; // Ensure the correct import path

const LoginPage = ({ setRole }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRoleState] = useState('Farmer'); // Default role: Farmer
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Reset form fields when toggling between login and register
  useEffect(() => {
    setUsername('');
    setPassword('');
    setRoleState('Farmer');
  }, [isLogin]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await api.post('/api/login', { username, password, role });
      if (response.data.success) {
        setRole(role); // Update the app's role state
        setMessage('Login successful!');
        if (role === 'Farmer') {
          navigate('/dashboard'); // Farmer Dashboard
        } else {
          navigate('/dashboard'); // Owner Dashboard
        }
      } else {
        setMessage(response.data.message || 'Invalid username or password');
      }
    } catch (err) {
      setMessage(err.response?.data?.message || 'An error occurred during login. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await api.post('/api/register', { username, password, role });
      if (response.data.success) {
        setMessage('Registration successful! Please log in.');
        setIsLogin(true); // Switch to login form
      } else {
        setMessage(response.data.message || 'Registration failed. Please try again.');
      }
    } catch (err) {
      setMessage(err.response?.data?.message || 'An error occurred during registration. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = (selectedRole) => {
    setRoleState(selectedRole);
  };

  return (
    <div className="login-container">
      <div className="form-container">
        <h2>{isLogin ? 'Login' : 'Register'}</h2>
        <form onSubmit={isLogin ? handleLogin : handleRegister}>
          <div className="input-group">
            <label>Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Role toggle for login */}
          {isLogin && (
            <div className="role-selection">
              <label>Role</label>
              <div className="role-buttons">
                <button
                  type="button"
                  onClick={() => handleRoleChange('Farmer')}
                  className={role === 'Farmer' ? 'selected' : ''}
                >
                  Farmer
                </button>
                <button
                  type="button"
                  onClick={() => handleRoleChange('Owner')}
                  className={role === 'Owner' ? 'selected' : ''}
                >
                  Owner
                </button>
              </div>
            </div>
          )}

          {/* Role dropdown for registration */}
          {!isLogin && (
            <div className="input-group">
              <label>Role</label>
              <select value={role} onChange={(e) => setRoleState(e.target.value)}>
                <option value="Farmer">Farmer</option>
                <option value="Owner">Owner</option>
              </select>
            </div>
          )}

          <button type="submit" disabled={loading} className="submit-button">
            {loading ? 'Processing...' : isLogin ? 'Login' : 'Register'}
          </button>
        </form>

        {/* Styled message */}
        {message && (
          <p
            className="message"
            style={{ color: message.toLowerCase().includes('success') ? 'green' : 'red' }}
          >
            {message}
          </p>
        )}

        <button onClick={() => setIsLogin(!isLogin)} className="switch-button">
          {isLogin ? 'Create a new account' : 'Already have an account? Login'}
        </button>
      </div>
    </div>
  );
};

export default LoginPage;
