import { render } from '@testing-library/react';
import AddTaskForm from './AddTaskForm';

describe('AddTaskForm Snapshot', () => {
  it('renders default form', () => {
    const { asFragment } = render(<AddTaskForm onAdd={jest.fn()} />);
    expect(asFragment()).toMatchSnapshot();
  });

  it('renders with error message', () => {
    const { asFragment, getByLabelText } = render(<AddTaskForm onAdd={jest.fn()} />);
    getByLabelText('title-input'); 
    expect(asFragment()).toMatchSnapshot();
  });
});
