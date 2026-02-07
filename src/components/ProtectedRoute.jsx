import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = () => {
    const { user, loading } = useAuth();

    const [showLoading, setShowLoading] = React.useState(true);

    // Safety timeout: if checking auth takes too long, redirect to login
    React.useEffect(() => {
        const timer = setTimeout(() => {
            if (loading) setShowLoading(false);
        }, 5000);
        return () => clearTimeout(timer);
    }, [loading]);

    if (loading && showLoading) {
        return (
            <div className="h-screen flex items-center justify-center bg-black">
                <div className="w-12 h-12 border-4 border-gray-800 border-t-red-500 rounded-full animate-spin"></div>
            </div>
        );
    }

    // If we're done loading OR we timed out
    if (!user && !loading) return <Navigate to="/admin/login" />;

    // Fallback if we timed out but still no user
    if (!user && showLoading === false) return <Navigate to="/admin/login" />;

    return user ? <Outlet /> : <Navigate to="/admin/login" />;
};

export default ProtectedRoute;
