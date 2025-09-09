export type TaskPriority = 'High' | 'Medium' | 'Low';
export type TaskStatus = 'Pending' | 'In Progress' | 'Completed';

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: TaskPriority;
  status: TaskStatus;
  createdAt: string; 
  completed?: boolean;
}

export const sampleTasks: Task[] = [
  {
    id: '1',
    title: 'Fix login bug',
    description: 'Users cannot sign in with Google.',
    priority: 'High',
    status: 'Pending',
    createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
  },
  {
    id: '2',
    title: 'Update docs',
    description: 'Add API usage examples.',
    priority: 'Medium',
    status: 'In Progress',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
  },
];
