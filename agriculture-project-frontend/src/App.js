import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import LoginPage from './components/LoginPage';
import MachineryRentals from './components/MachineryRentals';
import AddMachineryForm from './components/AddMachineryForm';
import FarmerDashboard from './components/FarmerDashboard';
import OwnerDashboard from './components/OwnerDashboard';
import EditMachineryForm from './components/EditMachineryForm';
import SplashScreen from './components/SplashScreen';  // Updated SplashScreen
import './App.css';

function App() {
  const [role, setRole] = useState('');
  const [showSplash, setShowSplash] = useState(true);  // Controls splash screen visibility

  useEffect(() => {
    const storedRole = localStorage.getItem('role');
    if (storedRole === null || storedRole === '') {
      localStorage.removeItem('role');
      setRole('');
    } else {
      setRole(storedRole);
    }
  }, []);

  useEffect(() => {
    if (role) {
      localStorage.setItem('role', role);
    } else {
      localStorage.removeItem('role');
    }
  }, [role]);

  const handleLogout = () => {
    setRole('');
    setShowSplash(true); // Show splash again on logout
  };

  if (showSplash) {
    return <SplashScreen onClose={() => setShowSplash(false)} />;
  }

  return (
    <Router>
      {role && <Navbar role={role} handleLogout={handleLogout} />}

      <Routes>
        {/* Default route */}
        <Route path="/" element={<Navigate to={role ? "/dashboard" : "/login"} replace />} />

        {!role ? (
          <>
            {/* Routes for unauthenticated users */}
            <Route path="/login" element={<LoginPage setRole={setRole} />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </>
        ) : (
          <>
            {/* Routes for Farmer */}
            {role === 'Farmer' && (
              <>
                <Route path="/dashboard" element={<FarmerDashboard />} />
                <Route path="/machinery" element={<MachineryRentals />} />
              </>
            )}

            {/* Routes for Owner */}
            {role === 'Owner' && (
              <>
                <Route path="/dashboard" element={<OwnerDashboard />} />
                <Route path="/add-machinery" element={<AddMachineryForm />} />
                <Route path="/edit-machinery/:machineryId" element={<EditMachineryForm />} />
              </>
            )}

            {/* Catch-all route for authenticated users */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </>
        )}
      </Routes>
    </Router>
  );
}

export default App;
