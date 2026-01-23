import { ReactNode, useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

interface RequireAuthProps {
  children: ReactNode;
  allowedRoles?: Array<'student' | 'educator' | 'admin'>;
}

const RequireAuth: React.FC<RequireAuthProps> = ({
  children,
  allowedRoles,
}) => {
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const location = useLocation();

  // Show loading indicator while auth state is loading
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  // If not authenticated, logout and redirect to login
  if (!isAuthenticated || !user) {
    useEffect(() => {
      logout();
    }, [logout]);
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If allowedRoles is set and user role is not allowed, redirect to dashboard
  if (allowedRoles && !allowedRoles.includes(user.role as any)) {
    return <Navigate to="/dashboard" state={{ from: location }} replace />;
  }

  // Otherwise, render children
  return <>{children}</>;
};

export default RequireAuth;
