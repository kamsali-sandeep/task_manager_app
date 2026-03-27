import React, { useState, useEffect } from 'react';
import TaskInput from './TaskInput';
import TaskList from './TaskList';
import '../styles/App.css';

/**
 * App Component - Main container for the Task Manager application
 * 
 * Features:
 * - Manages task state using useState hook
 * - Loads tasks from localStorage on mount
 * - Saves tasks to localStorage whenever they change
 * - Provides methods to add, complete, and delete tasks
 */
function App() {
  const [tasks, setTasks] = useState([]);
  const [taskCount, setTaskCount] = useState(0);

  // Load tasks from localStorage on component mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      try {
        const parsedTasks = JSON.parse(savedTasks);
        setTasks(parsedTasks);
      } catch (error) {
        console.error('Error loading tasks from localStorage:', error);
      }
    }
  }, []);

  // Save tasks to localStorage whenever tasks array changes
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  /**
   * Add a new task to the task list
   * @param {string} title - The title of the task
   */
  const handleAddTask = (title) => {
    if (title.trim() === '') return;

    const newTask = {
      id: Date.now(), // Simple unique ID using timestamp
      title: title.trim(),
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTaskCount(taskCount + 1);
  };

  /**
   * Toggle the completed status of a task
   * @param {number} taskId - The ID of the task to toggle
   */
  const handleToggleTask = (taskId) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  /**
   * Delete a task from the task list
   * @param {number} taskId - The ID of the task to delete
   */
  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
  };

  // Calculate statistics
  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <main className="app-container">
      <div className="app-wrapper">
        {/* Header */}
        <header className="app-header">
          <h1>📋 Task Manager</h1>
          <p className="app-subtitle">
            {tasks.length === 0
              ? 'No tasks yet. Add one to get started!'
              : `${completedCount} of ${tasks.length} tasks completed`}
          </p>
        </header>

        {/* Main Content */}
        <section className="app-content">
          {/* Task Input Section */}
          <TaskInput onAddTask={handleAddTask} />

          {/* Task List Section */}
          {tasks.length > 0 ? (
            <TaskList
              tasks={tasks}
              onToggleTask={handleToggleTask}
              onDeleteTask={handleDeleteTask}
            />
          ) : (
            <div className="empty-state">
              <p>✨ Your task list is empty. Create your first task!</p>
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="app-footer">
          <p>💾 Tasks are automatically saved to your browser</p>
        </footer>
      </div>
    </main>
  );
}

export default App;
