import React from 'react';

function Stats({ cheese, productionAuto, multiplicator }) {
  return (
    <div className="stats">
      <p>Total Cheese: {cheese}</p>
      <p>Cheese per second: {productionAuto * multiplicator}</p>
      <p>Cheese per minute: {(productionAuto * multiplicator) * 60}</p>
    </div>
  );
}

export default Stats;
