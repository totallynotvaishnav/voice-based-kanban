import { getTasksCollection, taskDefaults, validateTask } from '../models/Task.js';
import { parseTaskFromText } from '../services/nlpService.js';
import admin from 'firebase-admin';

export const getTasks = async (req, res, next) => {
    try {
        const { status, priority, search } = req.query;
        const tasksCollection = getTasksCollection();

        let query = tasksCollection;

        if (status) {
            query = query.where('status', '==', status);
        }
        if (priority) {
            query = query.where('priority', '==', priority);
        }

        const snapshot = await query.get();
        let tasks = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

        // Sort in memory to avoid composite index requirement
        tasks.sort((a, b) => {
            const dateA = a.createdAt?.toDate?.() || new Date(0);
            const dateB = b.createdAt?.toDate?.() || new Date(0);
            return dateB - dateA; // Descending order
        });

        if (search) {
            const searchLower = search.toLowerCase();
            tasks = tasks.filter(
                (task) =>
                    task.title?.toLowerCase().includes(searchLower) ||
                    task.description?.toLowerCase().includes(searchLower)
            );
        }

        res.json(tasks);
    } catch (error) {
        next(error);
    }
};

export const createTask = async (req, res, next) => {
    try {
        validateTask(req.body);
        const tasksCollection = getTasksCollection();

        const taskData = {
            ...taskDefaults,
            ...req.body,
            createdAt: admin.firestore.FieldValue.serverTimestamp(),
            updatedAt: admin.firestore.FieldValue.serverTimestamp(),
        };

        const docRef = await tasksCollection.add(taskData);
        const doc = await docRef.get();

        res.status(201).json({ id: doc.id, ...doc.data() });
    } catch (error) {
        next(error);
    }
};

export const updateTask = async (req, res, next) => {
    try {
        const tasksCollection = getTasksCollection();
        const docRef = tasksCollection.doc(req.params.id);
        const doc = await docRef.get();

        if (!doc.exists) {
            return res.status(404).json({ message: 'Task not found' });
        }

        const updateData = {
            ...req.body,
            updatedAt: admin.firestore.FieldValue.serverTimestamp(),
        };

        await docRef.update(updateData);
        const updatedDoc = await docRef.get();

        res.json({ id: updatedDoc.id, ...updatedDoc.data() });
    } catch (error) {
        next(error);
    }
};

export const deleteTask = async (req, res, next) => {
    try {
        const tasksCollection = getTasksCollection();
        const docRef = tasksCollection.doc(req.params.id);
        const doc = await docRef.get();

        if (!doc.exists) {
            return res.status(404).json({ message: 'Task not found' });
        }

        await docRef.delete();
        res.json({ message: 'Task deleted successfully' });
    } catch (error) {
        next(error);
    }
};

export const parseVoiceInput = async (req, res, next) => {
    try {
        const { transcript } = req.body;

        if (!transcript) {
            return res.status(400).json({ message: 'Transcript is required' });
        }

        const parsedTask = await parseTaskFromText(transcript);
        res.json({ transcript, ...parsedTask });
    } catch (error) {
        next(error);
    }
};
