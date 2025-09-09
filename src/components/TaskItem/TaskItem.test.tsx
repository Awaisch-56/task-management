import React from 'react';
import { render, screen, fireEvent, within } from '@testing-library/react';
import TaskList, { Task } from './TaskItem';

const sampleTasks: Task[] = [
  {
    id: '1',
    title: 'Task 1',
    description: 'First task',
    priority: 'High',
    status: 'Pending',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Task 2',
    description: 'Second task',
    priority: 'Low',
    status: 'Completed',
    createdAt: new Date().toISOString(),
  },
];

describe('TaskList Component', () => {
  test('renders task items', () => {
    render(<TaskList tasks={sampleTasks} />);
    expect(screen.getByText(/Task 1/i)).toBeInTheDocument();
    expect(screen.getByText(/Task 2/i)).toBeInTheDocument();
  });

  test('filters tasks by status', () => {
    render(<TaskList tasks={sampleTasks} />);
    fireEvent.change(screen.getByLabelText(/Filter:/i), { target: { value: 'Pending' } });
    expect(screen.getByText(/Task 1/i)).toBeInTheDocument();
    expect(screen.queryByText(/Task 2/i)).toBeNull();
  });

  test('searches tasks by title', () => {
    render(<TaskList tasks={sampleTasks} />);
    fireEvent.change(screen.getByPlaceholderText(/Search tasks/i), { target: { value: 'Task 2' } });
    expect(screen.getByText(/Task 2/i)).toBeInTheDocument();
    expect(screen.queryByText(/Task 1/i)).toBeNull();
  });

  test('calls onDelete when delete button is clicked', () => {
    const onDelete = jest.fn();
    render(<TaskList tasks={sampleTasks} onDelete={onDelete} />);
    const task1Element = screen.getByText('Task 1').closest('[data-testid="task-item"]');
    if (!task1Element) throw new Error('Task 1 element not found');
    fireEvent.click(within(task1Element as HTMLElement).getByLabelText('delete-task'));

    expect(onDelete).toHaveBeenCalledWith('1');
  });

  test('calls onToggle when toggle button is clicked', () => {
    const onToggle = jest.fn();
    render(<TaskList tasks={sampleTasks} onToggle={onToggle} />);
    const task1 = screen.getByText('Task 1').closest('[data-testid="task-item"]');
    if (!task1) throw new Error('Task 1 element not found');
    fireEvent.click(within(task1 as HTMLElement).getByLabelText('toggle-status'));

    expect(onToggle).toHaveBeenCalledWith('1');
  });

  test('opens edit modal and updates task', () => {
    const onEdit = jest.fn();
    render(<TaskList tasks={sampleTasks} onEdit={onEdit} />);

    const task1 = screen.getByText('Task 1').closest('[data-testid="task-item"]');
    if (!task1) throw new Error('Task 1 element not found');
    fireEvent.click(within(task1 as HTMLElement).getByLabelText('edit-task'));
    fireEvent.change(screen.getByPlaceholderText(/Title/i), { target: { value: 'Updated Task' } });
    fireEvent.click(screen.getByText(/Save/i));
    expect(onEdit).toHaveBeenCalledWith('1', expect.objectContaining({ title: 'Updated Task' }));
  });

  test('clears search input', () => {
    render(<TaskList tasks={sampleTasks} />);
    const input = screen.getByPlaceholderText(/Search tasks/i);
    fireEvent.change(input, { target: { value: 'Task 1' } });
    fireEvent.click(screen.getByText('✖'));
    expect(input).toHaveValue('');
  });
});
