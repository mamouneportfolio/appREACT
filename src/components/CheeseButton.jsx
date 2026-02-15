import React from 'react';

function CheeseButton({ handleClick }) {
  return (
    <button onClick={handleClick} className="cheese-button">
      🧀 Click!
    </button>
  );
}

export default CheeseButton;
