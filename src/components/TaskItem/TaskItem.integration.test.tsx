import React from 'react';
import { render, screen, fireEvent, within } from '@testing-library/react';
import TaskList, { Task } from './TaskItem';
import '@testing-library/jest-dom';

const sampleTasks: Task[] = [
  { id: '1', title: 'Task 1', description: 'Desc 1', priority: 'High', status: 'Pending', createdAt: new Date().toISOString() },
  { id: '2', title: 'Task 2', description: 'Desc 2', priority: 'Low', status: 'Completed', createdAt: new Date().toISOString() },
];

describe('TaskList Integration', () => {
  it('renders tasks and allows interaction', () => {
    const onEdit = jest.fn();
    const onDelete = jest.fn();
    const onToggle = jest.fn();

    render(<TaskList tasks={sampleTasks} onEdit={onEdit} onDelete={onDelete} onToggle={onToggle} />);

    // Check tasks render
    expect(screen.getByText('Task 1')).toBeInTheDocument();
    expect(screen.getByText('Task 2')).toBeInTheDocument();

    // Toggle status of Task 1
    const task1 = screen.getByText('Task 1').closest('[data-testid="task-item"]');
    if (!task1) throw new Error('Task 1 element not found');
    const task1El = task1 as HTMLElement; // cast to HTMLElement
    fireEvent.click(within(task1El).getByLabelText('toggle-status'));
    expect(onToggle).toHaveBeenCalledWith('1');

    
    fireEvent.click(within(task1El).getByLabelText('edit-task'));
    const titleInput = screen.getByDisplayValue('Task 1');
    fireEvent.change(titleInput, { target: { value: 'Edited Task' } });
    fireEvent.click(screen.getByText('Save'));
    expect(onEdit).toHaveBeenCalledWith('1', expect.objectContaining({ title: 'Edited Task' }));

    // Delete Task 1
    fireEvent.click(within(task1El).getByLabelText('delete-task'));
    expect(onDelete).toHaveBeenCalledWith('1');
  });

  it('filters and searches tasks', () => {
    render(<TaskList tasks={sampleTasks} />);

    // Filter Completed
    fireEvent.change(screen.getByLabelText('Filter:'), { target: { value: 'Completed' } });
    expect(screen.getByText('Task 2')).toBeInTheDocument();
    expect(screen.queryByText('Task 1')).toBeNull();

    // Search Task 2
    fireEvent.change(screen.getByPlaceholderText('Search tasks...'), { target: { value: 'Task 2' } });
    expect(screen.getByText('Task 2')).toBeInTheDocument();
  });
});
