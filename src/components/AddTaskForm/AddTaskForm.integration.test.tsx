import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import AddTaskForm from './AddTaskForm';
import TaskList, { Task } from '../TaskItem/TaskItem';
import '@testing-library/jest-dom';
import { sampleTasks } from '../../utils/testData';

describe('Task Integration Flow', () => {
  it('adds, edits, toggles, and deletes tasks', async () => {
    const addMock = jest.fn();
    const editMock = jest.fn();
    const deleteMock = jest.fn();
    const toggleMock = jest.fn();

    render(
      <>
        <AddTaskForm onAdd={addMock} />
        <TaskList
          tasks={sampleTasks}
          onEdit={editMock}
          onDelete={deleteMock}
          onToggle={toggleMock}
        />
      </>
    );

    // Add task
    fireEvent.change(screen.getByLabelText('title-input'), { target: { value: 'New Task' } });
    fireEvent.change(screen.getByLabelText('description-input'), { target: { value: 'Description' } });
    fireEvent.click(screen.getByText('Add Task'));

    await waitFor(() => expect(addMock).toHaveBeenCalledWith({
      title: 'New Task',
      description: 'Description',
      priority: 'Medium'
    }));

    // Toggle status
    fireEvent.click(screen.getAllByLabelText('toggle-status')[0]);
    expect(toggleMock).toHaveBeenCalledWith(sampleTasks[0].id);

    // Edit task
    fireEvent.click(screen.getAllByLabelText('edit-task')[0]);
    fireEvent.change(screen.getAllByPlaceholderText('Title')[1], { target: { value: 'Edited Task' } });
    fireEvent.click(screen.getByText('Save'));
    expect(editMock).toHaveBeenCalled();

    // Delete task
    fireEvent.click(screen.getAllByLabelText('delete-task')[0]);
    expect(deleteMock).toHaveBeenCalled();
  });

  it('filters and searches tasks', () => {
    render(<TaskList tasks={sampleTasks} />);
    fireEvent.change(screen.getByDisplayValue('All'), { target: { value: 'Pending' } });
    expect(screen.getByText(sampleTasks[0].title)).toBeInTheDocument();
    fireEvent.change(screen.getByPlaceholderText('Search tasks...'), { target: { value: 'Update' } });
expect(screen.queryByText(sampleTasks[1].title)).not.toBeInTheDocument();
  });
});
