import React, { useState } from 'react';
import styles from './TaskItem.module.css';

type TaskPriority = 'High' | 'Medium' | 'Low';
type TaskStatus = 'Pending' | 'In Progress' | 'Completed';

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: TaskPriority;
  status: TaskStatus;
  createdAt: string;
}

type Props = {
  tasks: Task[];
  onEdit?: (id: string, patch: Partial<Task>) => void;
  onDelete?: (id: string) => void;
  onToggle?: (id: string) => void;
};

export default function TaskList({ tasks = [], onEdit, onDelete, onToggle }: Props) {
  const [filter, setFilter] = useState<'All' | TaskStatus>('All');
  const [sortBy, setSortBy] = useState<'priority' | 'date'>('date');
  const [search, setSearch] = useState('');
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const filteredTasks = tasks.filter(
    (task) => filter === 'All' || task.status === filter
  );

  const searchedTasks = filteredTasks.filter(
    (task) =>
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.description?.toLowerCase().includes(search.toLowerCase())
  );

  const sortedTasks = [...searchedTasks].sort((a, b) => {
    if (sortBy === 'priority') {
      const priorityOrder: Record<TaskPriority, number> = {
        High: 1,
        Medium: 2,
        Low: 3,
      };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    } else {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
  });

  return (
    <div className={styles.wrapper}>
      <div className={styles.controls}>
        <label>
          Filter:{' '}
          <select value={filter} onChange={(e) => setFilter(e.target.value as any)}>
            <option value="All">All</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </label>

        <label style={{ marginLeft: '12px' }}>
          Sort by:{' '}
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)}>
            <option value="date">Creation Date</option>
            <option value="priority">Priority</option>
          </select>
        </label>

        <div className={styles.searchBox}>
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={styles.searchInput}
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className={styles.clearButton}
            >
              ✖
            </button>
          )}
        </div>
      </div>

      <div className={styles.taskListContainer}>
        {sortedTasks.length === 0 ? (
          <p className={styles.noData}>No data found.</p>
        ) : (
          sortedTasks.map((task) => {
            const priorityClass =
              task.priority === 'High'
                ? styles.priorityHigh
                : task.priority === 'Medium'
                  ? styles.priorityMedium
                  : styles.priorityLow;

            return (
              <div key={task.id} className={styles.container} data-testid="task-item">
                <div className={styles.content}>
                  <h4 className={styles.title}>
                    {task.title} <small>({task.status})</small>
                  </h4>
                  <div>{task.description}</div>
                  <div style={{ marginTop: 6 }} className={priorityClass} data-testid="priority">
                    {task.priority}
                  </div>
                </div>

                <div className={styles.controls}>
                  <button
                    aria-label="toggle-status"
                    onClick={() => onToggle?.(task.id)}
                    className={styles.button}
                  >
                    {task.status === 'Completed' ? 'Reopen' : 'Complete'}
                  </button>
                  <button
                    aria-label="edit-task"
                    onClick={() => setEditingTask(task)}
                    className={styles.button}
                  >
                    Edit
                  </button>
                  <button
                    aria-label="delete-task"
                    onClick={() => onDelete?.(task.id)}
                    className={styles.button}
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {editingTask && (
        <div className={styles.modalBackdrop}>
          <div className={styles.modal}>
            <h3>Edit Task</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (editingTask) {
                  onEdit?.(editingTask.id, {
                    title: editingTask.title,
                    description: editingTask.description,
                    priority: editingTask.priority,
                  });
                }
                setEditingTask(null);
              }}
            >
              <input
                type="text"
                value={editingTask.title}
                onChange={(e) =>
                  setEditingTask({ ...editingTask, title: e.target.value })
                }
                placeholder="Title"
                required
              />
              <textarea
                value={editingTask.description}
                onChange={(e) =>
                  setEditingTask({ ...editingTask, description: e.target.value })
                }
                placeholder="Description"
              />
              <select
                value={editingTask.priority}
                onChange={(e) =>
                  setEditingTask({
                    ...editingTask,
                    priority: e.target.value as TaskPriority,
                  })
                }
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>

              <div className={styles.modalActions}>
                <button type="submit" className={styles.saveBtn}>Save</button>
                <button type="button" onClick={() => setEditingTask(null)} className={styles.cancelBtn}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
