// src/components/LoadingSpinner.jsx
import React from 'react';
import './spinner.css'; // custom styles

const LoadingSpinner = () => {
  return (
    <div className="spinner-wrapper">
      <div className="spinner-cube">
        <div></div><div></div><div></div><div></div>
      </div>
    </div>
  );
};

export default LoadingSpinner;
