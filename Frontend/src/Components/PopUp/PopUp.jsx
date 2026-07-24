import React, { useState } from 'react';
import './PopUp.css'; // Import the CSS styles below

 function PopUp() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="app-container">
      {/* Clickable element to trigger popup */}
      <button onClick={() => setIsOpen(true)}>Open Popup</button>

      {/* Conditional rendering based on state */}
      {isOpen && (
        <div className="popup-overlay" onClick={() => setIsOpen(false)}>
          <div className="popup-content" onClick={(e) => e.stopPropagation()}>
            <span className="close-btn" onClick={() => setIsOpen(false)}>
              &times;
            </span>
            <h2>Popup Title</h2>
            <p>This is your React popup content!</p>
          </div>
        </div>
      )}
    </div>
  );
}
export default PopUp;