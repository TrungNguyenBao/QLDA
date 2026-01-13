import { Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middleware/auth.middleware';

const prisma = new PrismaClient();

// Get tasks for a project
export const getTasks = async (req: AuthRequest, res: Response) => {
    try {
        const { projectId } = req.query;
        if (!projectId) return res.status(400).json({ message: 'Project ID required' });

        const tasks = await prisma.task.findMany({
            where: { projectId: Number(projectId) },
            include: {
                assignee: { select: { id: true, name: true, avatarUrl: true } }
            },
            orderBy: { createdAt: 'desc' }
        });
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching tasks' });
    }
};

// Create Task
export const createTask = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.userId;
        if (!userId) return res.status(401).json({ message: 'Unauthorized' });

        const { projectId, title, description, columnId, assigneeId, priority, startDate, dueDate } = req.body;

        const task = await prisma.task.create({
            data: {
                projectId: Number(projectId),
                title,
                description,
                columnId: columnId ? Number(columnId) : null,
                priority: priority || 'MEDIUM',
                reporterId: userId,
                assigneeId: assigneeId ? Number(assigneeId) : null,
                startDate: startDate ? new Date(startDate) : null,
                dueDate: dueDate ? new Date(dueDate) : null,
            }
        });
        res.status(201).json(task);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Error creating task' });
    }
};

// Update Task Status (Drag & Drop)
export const updateTask = async (req: AuthRequest, res: Response) => {
    try {
        const { id } = req.params;
        const { columnId, title, assigneeId, priority } = req.body;

        const task = await prisma.task.update({
            where: { id: Number(id) },
            data: {
                columnId: columnId !== undefined ? Number(columnId) : undefined,
                title,
                assigneeId: assigneeId !== undefined ? Number(assigneeId) : undefined,
                priority
            }
        });
        res.json(task);
    } catch (error) {
        res.status(500).json({ message: 'Error updating task' });
    }
};
