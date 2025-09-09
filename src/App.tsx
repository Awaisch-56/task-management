import React from 'react';
import './App.css';
import TaskList from './components/TaskItem/TaskItem';
import AddTaskForm from './components/AddTaskForm/AddTaskForm';
import { useTaskManager } from './hooks/useTaskManager';

function App() {
  const taskManager = useTaskManager();

  return (
    <div className="App">
      <h1>Task Management Dashboard</h1>
      <AddTaskForm onAdd={taskManager.addTask} />
      <TaskList
        tasks={taskManager.tasks}
        onEdit={taskManager.updateTask}
        onDelete={taskManager.deleteTask}
        onToggle={taskManager.toggleStatus}
      />
    </div>
  );
}

export default App;
