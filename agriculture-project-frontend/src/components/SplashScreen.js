// src/components/SplashScreen.js

import React from 'react';
import './SplashScreen.css';

const SplashScreen = ({ onClose }) => {
  return (
    <div className="splash-container" onClick={onClose}>
      <img src="/logo.png" alt="Logo" className="logo breathing" />
    </div>
  );
};

export default SplashScreen;
