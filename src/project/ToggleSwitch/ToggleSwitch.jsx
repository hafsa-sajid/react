import React, { useState } from 'react';
import './ToggleSwitch.css';

export const ToggleSwitch = () => {
  // 1. State banayein (shuru mein switch off/false hoga)
  const [isOn, setIsOn] = useState(false);

  // 2. Click handle karne ka function
  const handleToggle = () => {
    setIsOn(!isOn); // Ye toggle karega: true ko false, false ko true
  };

  return (
    <div className="container">
      {/* 3. Dynamic Class: Agar isOn true hai to "on" class lag jaye, warna "off" */}
      <div 
        className={`toggle-switch ${isOn ? "on" : "off"}`} 
        onClick={handleToggle}
      >
        <div className="switch-circle"></div>
      </div>
      
      <p>Switch is **{isOn ? "ON" : "OFF"}**</p>
    </div>
  );
};

export default ToggleSwitch;