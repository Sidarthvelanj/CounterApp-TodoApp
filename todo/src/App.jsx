import React, { useState } from 'react';
import ToDoList from './ToDoList.jsx';
import Counter from './Counter.jsx';
import './index.css';

function App() {
  const [showTodo, setShowTodo] = useState(true);

  function toggleView() {
    setShowTodo(prev => !prev);
  }

  return (
    <div className="app-container">
      <div className="glass-box">
        <div className="view-wrapper">
          <div className={`view-panel ${showTodo ? 'show' : 'exit-left'}`}>
            {showTodo ? <ToDoList toggleView={toggleView} /> : null}
          </div>

          <div className={`view-panel ${!showTodo ? 'show' : 'exit-right'}`}>
            {!showTodo ? <Counter toggleView={toggleView} /> : null}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
