import { renderHook, act } from '@testing-library/react';
import { useTaskManager, Task, TaskPriority, TaskStatus } from '../useTaskManager';

describe('useTaskManager hook', () => {
  const sampleTask: Task = {
    id: '1',
    title: 'Test Task',
    description: 'Test description',
    priority: 'High' as TaskPriority,
    status: 'In Progress' as TaskStatus,
    createdAt: new Date().toISOString(),
  };

  it('should initialize with empty tasks', () => {
    const { result } = renderHook(() => useTaskManager());
    expect(result.current.tasks).toHaveLength(0);
    expect(result.current.filtered).toHaveLength(0);
  });

  it('should add a task', () => {
    const { result } = renderHook(() => useTaskManager());
    act(() => {
      result.current.addTask({ 
        title: 'New Task', 
        description: 'Desc', 
        priority: 'Medium' as TaskPriority 
      });
    });
    expect(result.current.tasks).toHaveLength(1);
    expect(result.current.tasks[0].title).toBe('New Task');
  });

  it('should update a task', () => {
    const { result } = renderHook(() => useTaskManager([sampleTask]));
    act(() => {
      result.current.updateTask('1', { title: 'Updated Task' });
    });
    expect(result.current.tasks[0].title).toBe('Updated Task');
  });

  it('should delete a task', () => {
    const { result } = renderHook(() => useTaskManager([sampleTask]));
    act(() => {
      result.current.deleteTask('1');
    });
    expect(result.current.tasks).toHaveLength(0);
  });

  it('should toggle task status', () => {
    const { result } = renderHook(() => useTaskManager([sampleTask]));
    act(() => {
      result.current.toggleStatus('1');
    });
    expect(result.current.tasks[0].status).toBe('Completed');
    act(() => {
      result.current.toggleStatus('1');
    });
    expect(result.current.tasks[0].status).toBe('In Progress');
  });

  it('should clear all tasks', () => {
    const { result } = renderHook(() => useTaskManager([sampleTask]));
    act(() => {
      result.current.clearAll();
    });
    expect(result.current.tasks).toHaveLength(0);
  });

  it('should filter tasks by status', () => {
    const tasks: Task[] = [
      { ...sampleTask, id: '1', status: 'In Progress' as TaskStatus },
      { ...sampleTask, id: '2', status: 'Completed' as TaskStatus },
    ];
    const { result } = renderHook(() => useTaskManager(tasks));

    act(() => result.current.setFilterStatus('Completed' as TaskStatus));
    expect(result.current.filtered).toHaveLength(1);
    expect(result.current.filtered[0].status).toBe('Completed');
  });

  it('should search tasks by title', () => {
    const tasks: Task[] = [
      { ...sampleTask, id: '1', title: 'Hello World' },
      { ...sampleTask, id: '2', title: 'Another Task' },
    ];
    const { result } = renderHook(() => useTaskManager(tasks));

    act(() => result.current.setSearch('hello'));
    expect(result.current.filtered).toHaveLength(1);
    expect(result.current.filtered[0].title).toBe('Hello World');
  });

  it('should sort tasks by priority', () => {
    const tasks: Task[] = [
      { ...sampleTask, id: '1', priority: 'Low' as TaskPriority },
      { ...sampleTask, id: '2', priority: 'High' as TaskPriority },
      { ...sampleTask, id: '3', priority: 'Medium' as TaskPriority },
    ];
    const { result } = renderHook(() => useTaskManager(tasks));

    act(() => result.current.setSortBy('priority'));
    const sortedPriorities = result.current.filtered.map(t => t.priority);
    expect(sortedPriorities).toEqual(['High', 'Medium', 'Low']);
  });
});