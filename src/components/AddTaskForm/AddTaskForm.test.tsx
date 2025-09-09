import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AddTaskForm from './AddTaskForm';
import { TaskPriority } from '../../utils/testData';

describe('AddTaskForm Component', () => {
  let mockOnAdd: jest.Mock;

  beforeEach(() => {
    mockOnAdd = jest.fn().mockResolvedValue({});
    jest.clearAllMocks();
  });

  it('displays error message if title is empty', async () => {
    render(<AddTaskForm onAdd={mockOnAdd} />);
    const submitButton = screen.getByRole('button', { name: /add task/i });
    await userEvent.click(submitButton);

    expect(screen.getByText('Title is required')).toBeInTheDocument();
    expect(mockOnAdd).not.toHaveBeenCalled();
  });

  it('displays error message if description is empty', async () => {
    render(<AddTaskForm onAdd={mockOnAdd} />);
    const titleInput = screen.getByPlaceholderText(/title/i);
    await userEvent.type(titleInput, 'Test Title');

    const submitButton = screen.getByRole('button', { name: /add task/i });
    await userEvent.click(submitButton);

    expect(screen.getByText('Description is required')).toBeInTheDocument();
    expect(mockOnAdd).not.toHaveBeenCalled();
  });

  it('calls onAdd with correct data when form is valid', async () => {
    render(<AddTaskForm onAdd={mockOnAdd} />);
    const user = userEvent.setup();

    const titleInput = screen.getByPlaceholderText(/title/i);
    const descInput = screen.getByPlaceholderText(/description/i);
    const prioritySelect = screen.getByRole('combobox');

    await user.type(titleInput, 'Test Title');
    await user.type(descInput, 'Test Description');
    await user.selectOptions(prioritySelect, 'High');

    const submitButton = screen.getByRole('button', { name: /add task/i });
    await user.click(submitButton);

    expect(mockOnAdd).toHaveBeenCalledWith({
      title: 'Test Title',
      description: 'Test Description',
      priority: 'High' as TaskPriority,
    });
  });

  it('displays success message after successful submission', async () => {
    render(<AddTaskForm onAdd={mockOnAdd} />);
    const user = userEvent.setup();

    await user.type(screen.getByPlaceholderText(/title/i), 'Test Title');
    await user.type(screen.getByPlaceholderText(/description/i), 'Test Description');

    await user.click(screen.getByRole('button', { name: /add task/i }));

    expect(await screen.findByText('Task added successfully')).toBeInTheDocument();
  });

  it('resets form after successful submission', async () => {
    render(<AddTaskForm onAdd={mockOnAdd} />);
    const user = userEvent.setup();

    const titleInput = screen.getByPlaceholderText(/title/i);
    const descInput = screen.getByPlaceholderText(/description/i);

    await user.type(titleInput, 'Test Title');
    await user.type(descInput, 'Test Description');

    await user.click(screen.getByRole('button', { name: /add task/i }));

    await waitFor(() => {
      expect(titleInput).toHaveValue('');
      expect(descInput).toHaveValue('');
    });
  });

  it('clears form and messages when Clear button is clicked', async () => {
    render(<AddTaskForm onAdd={mockOnAdd} />);
    const user = userEvent.setup();

    const titleInput = screen.getByPlaceholderText(/title/i);
    const descInput = screen.getByPlaceholderText(/description/i);
    const clearButton = screen.getByRole('button', { name: /clear/i });

    await user.type(titleInput, 'Test Title');
    await user.type(descInput, 'Test Description');

    await user.click(clearButton);

    expect(titleInput).toHaveValue('');
    expect(descInput).toHaveValue('');
    expect(screen.queryByText('Title is required')).not.toBeInTheDocument();
    expect(screen.queryByText('Task added successfully')).not.toBeInTheDocument();
  });

  it('prevents submission when form is invalid', async () => {
    render(<AddTaskForm onAdd={mockOnAdd} />);
    const submitButton = screen.getByRole('button', { name: /add task/i });
    await userEvent.click(submitButton);

    expect(mockOnAdd).not.toHaveBeenCalled();
  });
});
