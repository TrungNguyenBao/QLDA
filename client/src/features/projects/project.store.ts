import { create } from 'zustand';
import api from '@/lib/api';

export interface Project {
    id: number;
    name: string;
    description: string | null;
    startDate: string | null;
    endDate: string | null;
    ownerId: number;
    owner: {
        id: number;
        name: string | null;
        email: string;
    };
    _count: {
        tasks: number;
    };
}

interface ProjectState {
    projects: Project[];
    isLoading: boolean;
    fetchProjects: () => Promise<void>;
    createProject: (data: { name: string; description?: string; startDate?: Date; endDate?: Date }) => Promise<void>;
}

export const useProjectStore = create<ProjectState>((set, get) => ({
    projects: [],
    isLoading: false,

    fetchProjects: async () => {
        set({ isLoading: true });
        try {
            const res = await api.get('/projects');
            set({ projects: res.data, isLoading: false });
        } catch (error) {
            set({ isLoading: false });
            console.error('Failed to fetch projects', error);
        }
    },

    createProject: async (data) => {
        set({ isLoading: true });
        try {
            const res = await api.post('/projects', data);
            set((state) => ({
                projects: [...state.projects, { ...res.data, _count: { tasks: 0 } }], // Optimistic update or reload
                isLoading: false
            }));
            // Ideally we should reload to get relation data if needed, but for list view this might be enough if BE returns full object. 
            // The BE createProject returns the project object. We might need to fetch again to get owner relation if BE doesn't include it. 
            // For now let's just re-fetch to be safe and simple.
            await get().fetchProjects();
        } catch (error) {
            set({ isLoading: false });
            throw error;
        }
    },
}));
