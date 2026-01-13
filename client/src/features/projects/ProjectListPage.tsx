import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { Calendar, User2, ArrowRight } from 'lucide-react';
import { useProjectStore } from './project.store';
import { CreateProjectDialog } from './CreateProjectDialog';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
// import { Badge } from '@/components/ui/badge'; // Wait, I didn't install Badge yet, let's skip or use standard divs for now. Or install it.

// I'll stick to simple styling for badges to avoid install delays, or install it quickly.
// Actually standard Tailwind is fine.

export default function ProjectListPage() {
    const { projects, isLoading, fetchProjects } = useProjectStore();

    useEffect(() => {
        fetchProjects();
    }, [fetchProjects]);

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
                    <p className="text-muted-foreground mt-1">
                        Manage your projects, track progress, and collaborate with your team.
                    </p>
                </div>
                <CreateProjectDialog />
            </div>

            {isLoading && projects.length === 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="h-48 bg-gray-100 animate-pulse rounded-xl" />
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project) => (
                        <Card key={project.id} className="group hover:shadow-md transition-shadow cursor-pointer border-l-4 border-l-primary">
                            <CardHeader className="pb-3">
                                <CardTitle className="flex justify-between items-start gap-2">
                                    <span className="truncate" title={project.name}>{project.name}</span>
                                </CardTitle>
                                <div className="text-sm text-muted-foreground line-clamp-2 min-h-[40px]">
                                    {project.description || 'No description provided.'}
                                </div>
                            </CardHeader>
                            <CardContent className="pb-3">
                                <div className="flex items-center gap-4 text-sm text-gray-500">
                                    <div className="flex items-center gap-1">
                                        <Calendar size={14} />
                                        <span>{project.startDate ? format(new Date(project.startDate), 'MMM d, yyyy') : 'No date'}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <User2 size={14} />
                                        <span>{project._count?.tasks || 0} Tasks</span>
                                    </div>
                                </div>
                            </CardContent>
                            <CardFooter className="pt-0 flex justify-between items-center">
                                <div className="flex -space-x-2">
                                    {/* Placeholder for member avatars */}
                                    <div className="w-8 h-8 rounded-full bg-primary/10 border-2 border-white flex items-center justify-center text-xs font-medium text-primary">
                                        {project.owner?.name?.[0].toUpperCase()}
                                    </div>
                                </div>
                                <Link to={`/projects/${project.id}`} className="text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                                    View <ArrowRight size={14} />
                                </Link>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            )}

            {!isLoading && projects.length === 0 && (
                <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed">
                    <h3 className="text-lg font-medium text-gray-900">No projects yet</h3>
                    <p className="text-gray-500 mt-1">Get started by creating your first project.</p>
                    <div className="mt-4">
                        <CreateProjectDialog />
                    </div>
                </div>
            )}
        </div>
    );
}
