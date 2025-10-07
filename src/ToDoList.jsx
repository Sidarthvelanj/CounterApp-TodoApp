import React, { useState, useEffect, useRef } from 'react';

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

function ToDoList({ toggleView }) {
  const initial = () => {
    try {
      const saved = localStorage.getItem('tasks');
      return saved
        ? JSON.parse(saved)
        : [
            { id: Date.now() + 1, text: 'Eat Breakfast' },
            { id: Date.now() + 2, text: 'Go to a party' },
            { id: Date.now() + 3, text: 'Take Loki out for a walk' }
          ];
    } catch {
      return [
        { id: Date.now() + 1, text: 'Eat Breakfast' },
        { id: Date.now() + 2, text: 'Go to a party' },
        { id: Date.now() + 3, text: 'Take Loki out for a walk' }
      ];
    }
  };

  const [tasks, setTasks] = useState(initial);
  const [newTask, setNewTask] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem('tasks', JSON.stringify(tasks.map(t => ({ id: t.id, text: t.text }))));
    } catch {}
  }, [tasks]);

  function handleInputChange(event) {
    setNewTask(event.target.value);
  }

  function addTask() {
    const text = newTask.trim();
    if (text === '') return;
    const newItem = { id: Date.now(), text, _added: true };
    setTasks(prev => [...prev, newItem]);
    setNewTask('');
    inputRef.current?.focus();

    // remove _added flag after the next tick so entrance animation can run
    setTimeout(() => {
      setTasks(prev => prev.map(t => (t.id === newItem.id ? { id: t.id, text: t.text } : t)));
    }, 20);
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') addTask();
  }

  function deleteTask(id) {
    // add removed class for visual (optional) then remove from state
    setTasks(prev => prev.filter(t => t.id !== id));
  }

  function moveTaskUp(id) {
    setTasks(prev => {
      const i = prev.findIndex(t => t.id === id);
      if (i <= 0) return prev;
      const copy = [...prev];
      [copy[i - 1], copy[i]] = [copy[i], copy[i - 1]];
      return copy;
    });
  }

  function moveTaskDown(id) {
    setTasks(prev => {
      const i = prev.findIndex(t => t.id === id);
      if (i === -1 || i === prev.length - 1) return prev;
      const copy = [...prev];
      [copy[i + 1], copy[i]] = [copy[i], copy[i + 1]];
      return copy;
    });
  }

  return (
    <>
      <h1>To-Do List</h1>

      <div className="input-container">
        <input
          ref={inputRef}
          type="text"
          value={newTask}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder="Enter a new task"
          aria-label="New task"
        />
        <button
          type="button"
          className="add-button ripple"
          onClick={(e) => { animateClick(e); addTask(); }}
          aria-label="Add task"
        >
          Add Task
        </button>
      </div>

      <ol aria-live="polite">
        {tasks.map(task => (
          <li key={task.id} className={task._added ? 'added' : ''}>
            <span className="text">{task.text}</span>

            <div className="controls">
              <button
                type="button"
                className="delete-button ripple"
                onClick={(e) => { animateClick(e); deleteTask(task.id); }}
                aria-label={`Delete ${task.text}`}
              >
                ❌
              </button>

              <button
                type="button"
                className="move-up-button ripple"
                onClick={(e) => { animateClick(e); moveTaskUp(task.id); }}
                aria-label={`Move ${task.text} up`}
              >
                👆
              </button>

              <button
                type="button"
                className="move-down-button ripple"
                onClick={(e) => { animateClick(e); moveTaskDown(task.id); }}
                aria-label={`Move ${task.text} down`}
              >
                👇
              </button>
            </div>
          </li>
        ))}
      </ol>

      <div style={{ textAlign: 'right', marginTop: '20px' }}>
        <button
          type="button"
          className="move-down-button ripple"
          onClick={(e) => { animateClick(e); toggleView(); }}
          aria-label="Switch to Counter"
        >
          Switch to Counter
        </button>
      </div>
    </>
  );
}

export default ToDoList;
