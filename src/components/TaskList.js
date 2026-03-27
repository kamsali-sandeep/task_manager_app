import React from 'react';
import TaskItem from './TaskItem';
import '../styles/TaskList.css';

/**
 * TaskList Component - Displays all tasks in a list format
 * 
 * Features:
 * - Renders list of TaskItem components
 * - Passes callbacks for toggle and delete actions
 * - Uses proper key props for list items
 * - Separates completed and incomplete tasks for better UX
 * 
 * @param {Object} props - Component props
 * @param {Array} props.tasks - Array of task objects
 * @param {Function} props.onToggleTask - Callback to toggle task completion
 * @param {Function} props.onDeleteTask - Callback to delete a task
 */
function TaskList({ tasks, onToggleTask, onDeleteTask }) {
  // Separate tasks into incomplete and completed
  const incompleteTasks = tasks.filter((task) => !task.completed);
  const completedTasks = tasks.filter((task) => task.completed);

  return (
    <div className="task-list-container">
      {/* Incomplete Tasks Section */}
      {incompleteTasks.length > 0 && (
        <section className="task-section">
          <h2 className="task-section-title">📝 Active Tasks</h2>
          <ul className="task-list">
            {incompleteTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={() => onToggleTask(task.id)}
                onDelete={() => onDeleteTask(task.id)}
              />
            ))}
          </ul>
        </section>
      )}

      {/* Completed Tasks Section */}
      {completedTasks.length > 0 && (
        <section className="task-section">
          <h2 className="task-section-title">✅ Completed Tasks</h2>
          <ul className="task-list">
            {completedTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={() => onToggleTask(task.id)}
                onDelete={() => onDeleteTask(task.id)}
              />
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

export default TaskList;
