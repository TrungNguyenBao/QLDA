import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/features/auth/auth.store';
import {
    LayoutDashboard,
    FolderKanban,
    CheckSquare,
    Settings,
    LogOut,
    User
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface SidebarItemProps {
    icon: ReactNode;
    label: string;
    to: string;
    active: boolean;
}

const SidebarItem = ({ icon, label, to, active }: SidebarItemProps) => (
    <Link
        to={to}
        className={cn(
            "flex items-center gap-3 px-3 py-2 rounded-md transition-colors",
            active ? "bg-primary text-primary-foreground" : "hover:bg-muted text-gray-700"
        )}
    >
        {icon}
        <span className="font-medium">{label}</span>
    </Link>
);

export default function AppLayout({ children }: { children: ReactNode }) {
    const { pathname } = useLocation();
    const { user, logout } = useAuthStore();

    return (
        <div className="flex h-screen bg-gray-50">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r flex flex-col">
                <div className="p-6 border-b">
                    <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
                        <LayoutDashboard className="w-8 h-8" /> QLPM
                    </h1>
                </div>

                <nav className="flex-1 p-4 space-y-1">
                    <SidebarItem
                        icon={<LayoutDashboard size={20} />}
                        label="Dashboard"
                        to="/"
                        active={pathname === '/'}
                    />
                    <SidebarItem
                        icon={<FolderKanban size={20} />}
                        label="Projects"
                        to="/projects"
                        active={pathname.startsWith('/projects')}
                    />
                    <SidebarItem
                        icon={<CheckSquare size={20} />}
                        label="My Tasks"
                        to="/tasks"
                        active={pathname === '/tasks'}
                    />
                    {user?.role === 'ADMIN' && (
                        <SidebarItem
                            icon={<User size={20} />}
                            label="Users"
                            to="/users"
                            active={pathname === '/users'}
                        />
                    )}
                </nav>

                <div className="p-4 border-t border-gray-100">
                    <div className="flex items-center gap-3 mb-4 px-2">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                            {user?.name?.[0]?.toUpperCase() || 'U'}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{user?.name}</p>
                            <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                        </div>
                    </div>
                    <Button variant="outline" className="w-full justify-start gap-2" onClick={logout}>
                        <LogOut size={16} /> Logout
                    </Button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                <header className="h-16 bg-white border-b px-6 flex items-center justify-between sticky top-0 z-10">
                    <h2 className="text-lg font-semibold capitalize">
                        {pathname === '/' ? 'Dashboard' : pathname.split('/')[1]}
                    </h2>
                    <div className="flex items-center gap-4">
                        {/* Search & Notifications placeholders */}
                        <Button size="icon" variant="ghost"><Settings size={20} /></Button>
                    </div>
                </header>
                <div className="p-6">
                    {children}
                </div>
            </main>
        </div>
    );
}
