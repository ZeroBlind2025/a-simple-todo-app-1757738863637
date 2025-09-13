```tsx
import React from 'react';
import { format } from 'date-fns';

interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  dueDate?: Date;
  priority?: string;
}

interface TaskDetailProps {
  task: Task;
}

const TaskDetail: React.FC<TaskDetailProps> = ({ task }) => {
  if (!task) {
    return <div className="text-red-500">Task not found</div>;
  }

  return (
    <div className="max-w-lg mx-auto p-4 bg-white shadow-md rounded-lg">
      <h1 className="text-2xl font-bold text-gray-800 mb-2">{task.title}</h1>
      {task.description && (
        <p className="text-gray-600 mb-4">{task.description}</p>
      )}
      <div className="flex items-center mb-4">
        <span
          className={`inline-block px-3 py-1 text-sm font-semibold rounded-full ${
            task.completed ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'
          }`}
        >
          {task.completed ? 'Completed' : 'Pending'}
        </span>
      </div>
      {task.dueDate && (
        <div className="mb-4">
          <strong className="text-gray-700">Due Date:</strong>{' '}
          <span className="text-gray-600">
            {format(new Date(task.dueDate), 'PPP')}
          </span>
        </div>
      )}
      {task.priority && (
        <div className="mb-4">
          <strong className="text-gray-700">Priority:</strong>{' '}
          <span className="text-gray-600">{task.priority}</span>
        </div>
      )}
    </div>
  );
};

export default TaskDetail;
```