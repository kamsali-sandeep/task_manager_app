import React from 'react';
import '../styles/TaskItem.css';

/**
 * TaskItem Component - Represents a single task with complete/delete actions
 * 
 * Features:
 * - Displays task title with completion status
 * - Checkbox to mark task as complete
 * - Delete button to remove task
 * - Visual feedback for completed tasks (strikethrough)
 * - Accessibility features (aria labels)
 * 
 * @param {Object} props - Component props
 * @param {Object} props.task - Task object with id, title, and completed status
 * @param {Function} props.onToggle - Callback to toggle task completion
 * @param {Function} props.onDelete - Callback to delete the task
 */
function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      {/* Checkbox for marking task as complete */}
      <input
        type="checkbox"
        className="task-checkbox"
        checked={task.completed}
        onChange={onToggle}
        aria-label={`Mark "${task.title}" as ${
          task.completed ? 'incomplete' : 'complete'
        }`}
      />

      {/* Task Title */}
      <span className="task-title">{task.title}</span>

      {/* Delete Button */}
      <button
        className="task-delete-btn"
        onClick={onDelete}
        aria-label={`Delete task "${task.title}"`}
        title="Delete this task"
      >
        🗑️
      </button>
    </li>
  );
}

export default TaskItem;
