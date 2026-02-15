import React, { useState, useEffect } from 'react';
import CheeseButton from './components/CheeseButton';
import Stats from './components/Stats';
import Upgrades from './components/Upgrades';

function App() {
  const [cheese, setCheese] = useState(0);
  const [productionAuto, setProductionAuto] = useState(0);
  const [multiplicator, setMultiplicator] = useState(1);
  const [upgrades, setUpgrades] = useState([
    { id: 1, name: 'Fromagerie', cost: 10, bonus: 1, count: 0 },
    { id: 2, name: 'Ferme de chèvres', cost: 50, bonus: 5, count: 0 },
  ]);

  
  useEffect(() => {
    const interval = setInterval(() => {
      setCheese(prev => prev + productionAuto);
    }, 1000);
    return () => clearInterval(interval);
  }, [productionAuto]);

  
  const handleClick = () => {
    setCheese(prev => prev + 1 * multiplicator);
  };

  
  const buyUpgrade = (id) => {
    const upgrade = upgrades.find(u => u.id === id);
    if (cheese >= upgrade.cost) {
      setCheese(prev => prev - upgrade.cost);
      setProductionAuto(prev => prev + upgrade.bonus);
      const newUpgrades = upgrades.map(u =>
        u.id === id
          ? { ...u, cost: Math.round(u.cost * 1.15), count: u.count + 1 }
          : u
      );
      setUpgrades(newUpgrades);
    }
  };

  return (
    <div className="App">
      <h1>Cheese Clicker 🧀</h1>
      <CheeseButton handleClick={handleClick} />
      <Stats cheese={cheese} productionAuto={productionAuto} multiplicator={multiplicator} />
      <Upgrades upgrades={upgrades} buyUpgrade={buyUpgrade} />
    </div>
  );
}

export default App;
