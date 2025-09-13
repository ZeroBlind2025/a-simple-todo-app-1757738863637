```typescript
import { NextApiRequest, NextApiResponse } from 'next';
import { MongoClient } from 'mongodb';
import { Logger } from './logger'; // Assume a logger utility is available

const uri = process.env.MONGODB_URI || ''; // Ensure environment variable is set
const client = new MongoClient(uri);

interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  dueDate?: Date;
  priority?: string;
}

async function connectToDatabase() {
  if (!client.isConnected()) {
    await client.connect();
  }
  return client.db('todoApp').collection<Task>('tasks');
}

export default async function filterTasksByPriority(req: NextApiRequest, res: NextApiResponse) {
  const logger = new Logger();
  
  try {
    if (req.method !== 'GET') {
      res.setHeader('Allow', ['GET']);
      return res.status(405).end(`Method ${req.method} Not Allowed`);
    }

    const { priority } = req.query;

    if (typeof priority !== 'string') {
      logger.error('Invalid priority query parameter');
      return res.status(400).json({ error: 'Invalid priority query parameter' });
    }

    const tasksCollection = await connectToDatabase();
    const tasks = await tasksCollection.find({ priority }).toArray();

    res.status(200).json(tasks);
  } catch (error) {
    logger.error('Error filtering tasks by priority', error);
    res.status(500).json({ error: 'Internal Server Error' });
  } finally {
    await client.close();
  }
}
```