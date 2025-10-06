import React, { useState } from 'react';

// click animation helper (safe, local to component)
function animateClick(e) {
  const btn = e.currentTarget;
  if (!btn) return;
  btn.classList.add('clicked');
  if (!btn.classList.contains('ripple')) btn.classList.add('ripple');
  window.setTimeout(() => {
    btn.classList.remove('clicked');
  }, 160);
}

function Counter({ toggleView }) {
  const [count, setCount] = useState(0);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => Math.max(0, prev - 1));
  const reset = () => setCount(0);

  return (
    <>
      <h1>Counter</h1>
      <div className="counter-display" aria-live="polite">{count}</div>

      <div className="input-container">
        <button
          type="button"
          className="add-button ripple"
          onClick={(e) => { animateClick(e); increment(); }}
          aria-label="Increase count"
        >
          ➕
        </button>

        <button
          type="button"
          className="delete-button ripple"
          onClick={(e) => { animateClick(e); decrement(); }}
          aria-label="Decrease count"
        >
          ➖
        </button>

        <button
          type="button"
          className="move-up-button ripple"
          onClick={(e) => { animateClick(e); reset(); }}
          aria-label="Reset count"
        >
          🔄 Reset
        </button>
      </div>

      <div style={{ textAlign: 'right', marginTop: '20px' }}>
        <button
          type="button"
          className="move-down-button ripple"
          onClick={(e) => { animateClick(e); toggleView(); }}
          aria-label="Switch to To-Do List"
        >
          Switch to To-Do List
        </button>
      </div>
    </>
  );
}

export default Counter;
