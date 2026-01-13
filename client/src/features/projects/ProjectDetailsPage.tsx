import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { KanbanBoard } from './KanbanBoard';
import api from '@/lib/api';
import { Loader2 } from 'lucide-react';

import { CreateTaskDialog } from '../tasks/CreateTaskDialog';

export default function ProjectDetailsPage() {
    const { id } = useParams();
    const [project, setProject] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchProjectDetails = async () => {
            try {
                const res = await api.get(`/projects/${id}`);
                setProject(res.data);
            } catch (error) {
                console.error("Failed to load project", error);
            } finally {
                setIsLoading(false);
            }
        };
        if (id) fetchProjectDetails();
    }, [id]);

    if (isLoading) return <div className="flex justify-center p-10"><Loader2 className="animate-spin" /></div>;
    if (!project) return <div className="p-10 text-center">Project not found</div>;

    return (
        <div className="h-[calc(100vh-100px)] flex flex-col">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h1 className="text-2xl font-bold">{project.name}</h1>
                    <p className="text-muted-foreground text-sm">{project.description}</p>
                </div>
                <CreateTaskDialog projectId={project.id} />
            </div>

            <div className="flex-1 overflow-x-auto">
                <KanbanBoard projectId={project.id} columns={project.columns} />
            </div>
        </div>
    );
}
