import { getDB } from '../config/database.js';

export const getTasksCollection = () => getDB().collection('tasks');

export const taskDefaults = {
    title: '',
    description: '',
    status: 'To Do',
    priority: 'Medium',
    dueDate: null,
    createdAt: null,
    updatedAt: null,
};

export const validateTask = (task) => {
    const validStatuses = ['To Do', 'In Progress', 'Done'];
    const validPriorities = ['Low', 'Medium', 'High', 'Urgent'];

    if (!task.title || typeof task.title !== 'string') {
        throw new Error('Title is required and must be a string');
    }

    if (task.status && !validStatuses.includes(task.status)) {
        throw new Error(`Status must be one of: ${validStatuses.join(', ')}`);
    }

    if (task.priority && !validPriorities.includes(task.priority)) {
        throw new Error(`Priority must be one of: ${validPriorities.join(', ')}`);
    }

    return true;
};
