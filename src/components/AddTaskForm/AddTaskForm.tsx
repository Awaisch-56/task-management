import React, { useState } from 'react';
import styles from './AddTaskForm.module.css';
import { TaskPriority } from '../../utils/testData';

type Props = {
  onAdd: (payload: { title: string; description?: string; priority: TaskPriority }) => Promise<any> | any;
};

export default function AddTaskForm({ onAdd }: Props) {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('Medium');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const validate = () => {
    if (!title.trim()) {
      setError('Title is required');
      return false;
    }
    if (!desc.trim()) {
      setError('Description is required');
      return false;
    }
    setError('');
    return true;
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setSuccess('');
    if (!validate()) return;

    try {
      await Promise.resolve(onAdd({ title: title.trim(), description: desc.trim(), priority }));
      setSuccess('Task added successfully');
      setTitle('');
      setDesc('');
      setPriority('Medium');

      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to add task');

      setTimeout(() => setError(''), 3000);
    }
  };

  return (
    <>
      {error && <div className={`${styles.toast} ${styles.error}`}>{error}</div>}
      {success && <div className={`${styles.toast} ${styles.success}`}>{success}</div>}

      <form className={styles.form} onSubmit={handleSubmit} aria-label="add-task-form">
        <input
          className={styles.input}
          placeholder="Title"
          value={title}
          onChange={e => {
            setTitle(e.target.value);
            if (error) validate();
          }}
          aria-label="title-input"
        />
        <textarea
          className={styles.input}
          placeholder="Description"
          value={desc}
          onChange={e => setDesc(e.target.value)}
          aria-label="description-input"
        />
        <select value={priority} onChange={e => setPriority(e.target.value as TaskPriority)} aria-label="priority-select">
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <div className={styles.actions}>
          <button type="submit">Add Task</button>
          <button type="button" onClick={() => {
            setTitle('');
            setDesc('');
            setPriority('Medium');
            setError('');
            setSuccess('');
          }}>
            Clear
          </button>
        </div>
      </form>
    </>
  );
}
