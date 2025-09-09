import { useCallback, useMemo, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

export type TaskPriority = 'High' | 'Medium' | 'Low';
export type TaskStatus = 'Pending' | 'In Progress' | 'Completed';

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: TaskPriority;
  status: TaskStatus;
  createdAt: string;
}


export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: TaskPriority;
  status: TaskStatus;
  createdAt: string;
}

export type SortBy = 'priority' | 'createdAt';

export function useTaskManager(initialTasks: Task[] = []) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [filterStatus, setFilterStatus] = useState<TaskStatus | 'All'>('All');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<SortBy>('createdAt');

  const addTask = useCallback((payload: { title: string; description?: string; priority: TaskPriority }) => {
    const newTask: Task = {
      id: uuidv4(),
      title: payload.title,
      description: payload.description || '',
      priority: payload.priority,
      status: 'In Progress',
      createdAt: new Date().toISOString(),
    };
    setTasks(prev => [newTask, ...prev]);
    return newTask;
  }, []);

 const updateTask = useCallback((id: string, patch: Partial<Task>) => {
  setTasks(prev => prev.map(t => (t.id === id ? { ...t, ...patch } : t)));
}, []);

  const deleteTask = useCallback((id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  }, []);

  const toggleStatus = useCallback((id: string) => {
    setTasks(prev =>
      prev.map(t => {
        if (t.id !== id) return t;
        const next = t.status === 'Completed' ? 'In Progress' : 'Completed';
        return { ...t, status: next };
      }),
    );
  }, []);

  const clearAll = useCallback(() => setTasks([]), []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = tasks.slice();

    if (filterStatus !== 'All') {
      list = list.filter(t => t.status === filterStatus);
    }
    if (q) {
      list = list.filter(
        t =>
          t.title.toLowerCase().includes(q) ||
          (t.description || '').toLowerCase().includes(q),
      );
    }

    if (sortBy === 'priority') {
      const priorityOrder: Record<TaskPriority, number> = {
        High: 1,
        Medium: 2,
        Low: 3,
      };
      list.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
    } else if (sortBy === 'createdAt') {
      list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    return list;
  }, [tasks, filterStatus, search, sortBy]);

  return {
    tasks,
    filtered,
    addTask,
    updateTask,
    deleteTask,
    toggleStatus,
    clearAll,
    filterStatus,
    setFilterStatus,
    search,
    setSearch,
    sortBy,
    setSortBy,
  } as const;
}
