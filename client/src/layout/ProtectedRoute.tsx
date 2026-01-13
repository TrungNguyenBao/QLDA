import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/features/auth/auth.store';
import AppLayout from '@/layout/AppLayout';

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const { token, initialize, isLoading } = useAuthStore();
    const navigate = useNavigate();

    useEffect(() => {
        initialize();
    }, []);

    useEffect(() => {
        if (!token && !isLoading) {
            // Small delay or check to ensure init is done
            const savedToken = localStorage.getItem('token');
            if (!savedToken) {
                navigate('/login');
            }
        }
    }, [token, isLoading, navigate]);

    if (!token) return null; // Or loading spinner

    return <AppLayout>{children}</AppLayout>;
}
