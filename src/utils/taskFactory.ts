import { Task, TaskPriority, TaskStatus } from '../hooks/useTaskManager';
import { v4 as uuidv4 } from 'uuid';

export const createTask = ({
  title = 'Sample Task',
  description = 'Sample Description',
  priority = 'Medium' as TaskPriority,
  status = 'Pending' as TaskStatus,
}: Partial<Task> = {}): Task => ({
  id: uuidv4(),
  title,
  description,
  priority,
  status,
  createdAt: new Date().toISOString(),
});
