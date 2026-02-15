import React from 'react';

function Upgrades({ upgrades, buyUpgrade }) {
  return (
    <div className="upgrades">
      <h2>Upgrades</h2>
      {upgrades.map(upg => (
        <div key={upg.id}>
          <button onClick={() => buyUpgrade(upg.id)}>
            {upg.name} ({upg.cost} 🧀)
          </button>
          <span> Owned: {upg.count}</span>
        </div>
      ))}
    </div>
  );
}

export default Upgrades;
