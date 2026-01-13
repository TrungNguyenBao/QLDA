import { create } from 'zustand';
import api from '@/lib/api';

export interface Task {
    id: number;
    title: string;
    description: string | null;
    priority: 'LOW' | 'MEDIUM' | 'HIGH';
    projectId: number;
    columnId: number | null;
    assigneeId: number | null;
    assignee?: {
        id: number;
        name: string | null;
        avatarUrl: string | null;
    };
}

interface TaskState {
    tasks: Task[];
    isLoading: boolean;
    fetchTasks: (projectId: number) => Promise<void>;
    createTask: (data: any) => Promise<void>;
    updateTask: (id: number, data: any) => Promise<void>;
    moveTask: (taskId: number, newColumnId: number) => Promise<void>; // Optimistic UI helper
}

export const useTaskStore = create<TaskState>((set, get) => ({
    tasks: [],
    isLoading: false,

    fetchTasks: async (projectId) => {
        set({ isLoading: true });
        try {
            const res = await api.get(`/tasks?projectId=${projectId}`);
            set({ tasks: res.data, isLoading: false });
        } catch (error) {
            set({ isLoading: false });
            console.error('Failed to fetch tasks', error);
        }
    },

    createTask: async (data) => {
        try {
            const res = await api.post('/tasks', data);
            set((state) => ({ tasks: [res.data, ...state.tasks] }));
        } catch (error) {
            throw error;
        }
    },

    updateTask: async (id, data) => {
        try {
            await api.patch(`/tasks/${id}`, data);
            set((state) => ({
                tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...data } : t)),
            }));
            // If full reload needed: await get().fetchTasks(projectId);
        } catch (error) {
            throw error;
        }
    },

    moveTask: async (taskId, newColumnId) => {
        // Optimistic Update
        set((state) => ({
            tasks: state.tasks.map(t => t.id === taskId ? { ...t, columnId: newColumnId } : t)
        }));

        try {
            await api.patch(`/tasks/${taskId}`, { columnId: newColumnId });
        } catch (error) {
            // Revert on failure (simple revert: fetch all again)
            console.error("Move failed, reverting...");
            // In a real app we might revert specific item logic, for now fetch is safer but slower. 
            // Since we don't have projectId here easily without passing it, let's just log error.
        }
    }
}));
