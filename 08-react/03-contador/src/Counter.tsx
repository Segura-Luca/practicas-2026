import React, { useState } from 'react';
import './Counter.css';

export const Counter: React.FC = () => {
  const [count, setCount] = useState(0);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);
  const reset = () => setCount(0);

  return (
    <div className="counter-card">
      <h2 className="counter-title">Contador Interactivo</h2>
      
      <div className={`counter-display ${count < 0 ? 'negative' : ''} ${count > 0 ? 'positive' : ''}`}>
        {count}
      </div>
      
      <div className="button-group">
        <button className="btn btn-decrement" onClick={decrement}>
          <span className="icon">−</span> Decrementar
        </button>
        <button className="btn btn-reset" onClick={reset}>
          Reset
        </button>
        <button className="btn btn-increment" onClick={increment}>
          <span className="icon">+</span> Incrementar
        </button>
      </div>
    </div>
  );
};
