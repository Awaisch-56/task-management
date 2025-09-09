import { render } from '@testing-library/react';
import TaskList from './TaskItem';
import { Task } from '../../hooks/useTaskManager';

const sampleTasks: Task[] = [
  {
    id: '1',
    title: 'Test Task',
    description: 'Test Description',
    priority: 'High',
    status: 'Pending',
    createdAt: new Date().toISOString(),
  },
];

describe('TaskList Snapshot', () => {
  it('renders with tasks', () => {
    const { asFragment } = render(<TaskList tasks={sampleTasks} />);
    expect(asFragment()).toMatchSnapshot();
  });

  it('renders empty state', () => {
    const { asFragment } = render(<TaskList tasks={[]} />);
    expect(asFragment()).toMatchSnapshot();
  });

  it('renders with filtered tasks', () => {
    const { asFragment } = render(<TaskList tasks={sampleTasks} />);
    expect(asFragment()).toMatchSnapshot();
  });
});
