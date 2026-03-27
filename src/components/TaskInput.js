import React, { useState } from 'react';
import '../styles/TaskInput.css';

/**
 * TaskInput Component - Handles user input for creating new tasks
 * 
 * Features:
 * - Controlled input component using useState
 * - Clear button after task is added
 * - Support for Enter key to submit
 * - Input validation (no empty tasks)
 * 
 * @param {Object} props - Component props
 * @param {Function} props.onAddTask - Callback function to add a new task
 */
function TaskInput({ onAddTask }) {
  const [inputValue, setInputValue] = useState('');

  /**
   * Handle input change event
   * @param {Event} event - The input change event
   */
  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };

  /**
   * Handle adding a new task
   * Validates input, calls the callback, and resets the input
   */
  const handleAddClick = () => {
    if (inputValue.trim() !== '') {
      onAddTask(inputValue);
      setInputValue(''); // Clear input after adding task
    }
  };

  /**
   * Handle Enter key press to add task
   * @param {Event} event - The keyboard event
   */
  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      handleAddClick();
    }
  };

  return (
    <div className="task-input-container">
      <input
        type="text"
        className="task-input"
        placeholder="Add a new task..."
        value={inputValue}
        onChange={handleInputChange}
        onKeyPress={handleKeyPress}
        aria-label="Add a new task"
      />
      <button
        className="task-add-btn"
        onClick={handleAddClick}
        disabled={inputValue.trim() === ''}
        aria-label="Add task button"
      >
        ➕ Add
      </button>
    </div>
  );
}

export default TaskInput;
