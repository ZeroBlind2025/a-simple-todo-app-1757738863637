```tsx
import React from 'react';
import { Task } from '../types';
import classNames from 'classnames';

interface TaskListProps {
  tasks: Task[];
}

const TaskList: React.FC<TaskListProps> = ({ tasks }) => {
  if (!tasks || tasks.length === 0) {
    return <p className="text-center text-gray-500">No tasks available.</p>;
  }

  return (
    <ul className="space-y-4">
      {tasks.map((task) => (
        <li
          key={task.id}
          className={classNames(
            'p-4 border rounded-lg shadow-sm',
            task.completed ? 'bg-green-100 border-green-300' : 'bg-white border-gray-300'
          )}
        >
          <h3 className="text-lg font-semibold text-gray-800">{task.title}</h3>
          {task.description && <p className="text-gray-600">{task.description}</p>}
          <div className="flex items-center justify-between mt-2">
            {task.dueDate && (
              <span className="text-sm text-gray-500">
                Due: {new Date(task.dueDate).toLocaleDateString()}
              </span>
            )}
            {task.priority && (
              <span
                className={classNames(
                  'px-2 py-1 text-xs font-medium rounded',
                  task.priority === 'high' ? 'bg-red-200 text-red-800' : '',
                  task.priority === 'medium' ? 'bg-yellow-200 text-yellow-800' : '',
                  task.priority === 'low' ? 'bg-green-200 text-green-800' : ''
                )}
              >
                {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
              </span>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
};

export default TaskList;
```

```tsx
// types.ts
export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  dueDate?: Date;
  priority?: 'high' | 'medium' | 'low';
}
```