import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useProjectStore } from '@/features/projects/project.store';
import { useAuthStore } from '@/features/auth/auth.store';
import {
    FolderKanban,
    CheckCircle2,
    Clock,
    Users,
    ArrowRight,
    TrendingUp
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function DashboardPage() {
    const { projects, fetchProjects } = useProjectStore();
    const user = useAuthStore((state) => state.user);
    const [stats, setStats] = useState({
        totalProjects: 0,
        activeTasks: 0,
        completedTasks: 0,
        teamMembers: 0,
    });

    useEffect(() => {
        fetchProjects();
    }, [fetchProjects]);

    useEffect(() => {
        // Calculate stats from projects
        const totalProjects = projects.length;
        const activeTasks = projects.reduce((sum, p) => sum + (p._count?.tasks || 0), 0);

        setStats({
            totalProjects,
            activeTasks,
            completedTasks: Math.floor(activeTasks * 0.3), // Mock data
            teamMembers: 5, // Mock data
        });
    }, [projects]);

    const statCards = [
        {
            title: 'Total Projects',
            value: stats.totalProjects,
            icon: FolderKanban,
            color: 'text-blue-600',
            bgColor: 'bg-blue-50',
            trend: '+12%',
        },
        {
            title: 'Active Tasks',
            value: stats.activeTasks,
            icon: Clock,
            color: 'text-orange-600',
            bgColor: 'bg-orange-50',
            trend: '+8%',
        },
        {
            title: 'Completed',
            value: stats.completedTasks,
            icon: CheckCircle2,
            color: 'text-green-600',
            bgColor: 'bg-green-50',
            trend: '+23%',
        },
        {
            title: 'Team Members',
            value: stats.teamMembers,
            icon: Users,
            color: 'text-purple-600',
            bgColor: 'bg-purple-50',
            trend: '+2',
        },
    ];

    const recentProjects = projects.slice(0, 5);

    return (
        <div className="space-y-6">
            {/* Welcome Section */}
            <div>
                <h1 className="text-3xl font-bold tracking-tight">
                    Welcome back, {user?.name || user?.email?.split('@')[0] || 'User'}! 👋
                </h1>
                <p className="text-muted-foreground mt-1">
                    Here's what's happening with your projects today.
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <Card key={stat.title} className="hover:shadow-lg transition-shadow">
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">
                                    {stat.title}
                                </CardTitle>
                                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                                    <Icon className={`h-4 w-4 ${stat.color}`} />
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="text-3xl font-bold">{stat.value}</div>
                                <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                                    <TrendingUp className="h-3 w-3 text-green-600" />
                                    <span className="text-green-600 font-medium">{stat.trend}</span>
                                    <span>from last month</span>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* Recent Projects */}
            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle>Recent Projects</CardTitle>
                    <Link to="/projects">
                        <Button variant="ghost" size="sm">
                            View All <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </Link>
                </CardHeader>
                <CardContent>
                    {recentProjects.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground">
                            <FolderKanban className="h-12 w-12 mx-auto mb-3 opacity-50" />
                            <p>No projects yet. Create your first project to get started!</p>
                            <Link to="/projects">
                                <Button className="mt-4">Create Project</Button>
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {recentProjects.map((project) => (
                                <Link
                                    key={project.id}
                                    to={`/projects/${project.id}`}
                                    className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors border"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                            <FolderKanban className="h-5 w-5 text-primary" />
                                        </div>
                                        <div>
                                            <h4 className="font-medium">{project.name}</h4>
                                            <p className="text-sm text-muted-foreground line-clamp-1">
                                                {project.description || 'No description'}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                        <span>{project._count?.tasks || 0} tasks</span>
                                        <ArrowRight className="h-4 w-4" />
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
