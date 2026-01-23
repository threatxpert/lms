import React, { ReactNode, useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  ChevronLeft, 
  ChevronRight, 
  Home, 
  BookOpen, 
  Calendar, 
  FileText, 
  Award, 
  Settings, 
  LogOut, 
  ShoppingCart, 
  User, 
  Video, 
  CheckCircle
} from 'lucide-react';
import AIAssistantWidget from '@/components/shared/AIAssistantWidget';
import { useCart } from '@/contexts/CartContext';

interface DashboardLayoutProps {
  children: ReactNode;
  hideAIAssistant?: boolean;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ 
  children,
  hideAIAssistant = false
}) => {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  // Add useEffect for mobile detection
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) { // md breakpoint
        setCollapsed(true);
      } else {
        setCollapsed(false);
      }
    };

    // Set initial state
    handleResize();

    // Add event listener
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (!user) {
    return <div>Loading...</div>;
  }

  const isActive = (path: string) => {
    return location.pathname.startsWith(path);
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase();
  };

  // Define navigation links based on user role
  const getNavLinks = () => {
    // Common links for all roles
    const links = [
      { 
        to: '/dashboard', 
        icon: <Home className="h-5 w-5" />, 
        label: 'Dashboard', 
        active: isActive('/dashboard') && !isActive('/dashboard/') 
      },
    ];
    
    // Role-specific links
    if (user.role === 'student') {
      links.push(
        { 
          to: '/dashboard/profile', 
          icon: <User className="h-5 w-5" />, 
          label: 'Profile', 
          active: isActive('/dashboard/profile') 
        },
        { 
          to: '/dashboard/courses', 
          icon: <BookOpen className="h-5 w-5" />, 
          label: 'My Courses', 
          active: isActive('/dashboard/courses') 
        },
        { 
          to: '/dashboard/schedule', 
          icon: <Calendar className="h-5 w-5" />, 
          label: 'Live Classes', 
          active: isActive('/dashboard/schedule') 
        },
        { 
          to: '/dashboard/materials', 
          icon: <FileText className="h-5 w-5" />, 
          label: 'Materials', 
          active: isActive('/dashboard/materials') 
        },
        { 
          to: '/dashboard/exams', 
          icon: <CheckCircle className="h-5 w-5" />, 
          label: 'Exams', 
          active: isActive('/dashboard/exams') 
        },
        { 
          to: '/dashboard/certificates', 
          icon: <Award className="h-5 w-5" />, 
          label: 'Certificates', 
          active: isActive('/dashboard/certificates') 
        }
      );
    } else if (user.role === 'educator') {
      links.push(
        { 
          to: '/dashboard/profile', 
          icon: <User className="h-5 w-5" />, 
          label: 'Profile', 
          active: isActive('/dashboard/profile') 
        },
        { 
          to: '/dashboard/my-courses', 
          icon: <BookOpen className="h-5 w-5" />, 
          label: 'My Courses', 
          active: isActive('/dashboard/my-courses') 
        },
        { 
          to: '/dashboard/schedule-class', 
          icon: <Calendar className="h-5 w-5" />, 
          label: 'Live Classes', 
          active: isActive('/dashboard/schedule-class') 
        },
        { 
          to: '/dashboard/Exam-creator', 
          icon: <CheckCircle className="h-5 w-5" />, 
          label: 'Exam Creator', 
          active: isActive('/dashboard/Exam-creator') 
        },
        { 
          to: '/dashboard/Upload-Material', 
          icon: <BookOpen className="h-5 w-5" />, 
          label: 'Upload Material', 
          active: isActive('/dashboard/Upload-Material') 
        },
        { 
          to: '/dashboard/uploads', 
          icon: <FileText className="h-5 w-5" />, 
          label: 'Create New Course', 
          active: isActive('/dashboard/uploads') 
        },
        { 
          to: '/dashboard/Course-Modules', 
          icon: <Video className="h-5 w-5" />, 
          label: 'modules', 
          active: isActive('/dashboard/Course-Modules') 
        },
        { 
          to: '/dashboard/ebooks', 
          icon: <BookOpen className="h-5 w-5" />, 
          label: 'E-books', 
          active: isActive('/dashboard/ebooks') 
        },
        { 
          to: '/dashboard/insights', 
          icon: <Award className="h-5 w-5" />, 
          label: 'Insights', 
          active: isActive('/dashboard/insights') 
        }
      );
    } else if (user.role === 'admin') {
      links.push(
        { 
          to: '/dashboard/profile', 
          icon: <User className="h-5 w-5" />, 
          label: 'Profile', 
          active: isActive('/dashboard/profile') 
        },
        { 
          to: '/dashboard/users', 
          icon: <User className="h-5 w-5" />, 
          label: 'User Management', 
          active: isActive('/dashboard/users') 
        },
        { 
          to: '/dashboard/content', 
          icon: <FileText className="h-5 w-5" />, 
          label: 'Content', 
          active: isActive('/dashboard/content') 
        },
        { 
          to: '/dashboard/analytics', 
          icon: <Award className="h-5 w-5" />, 
          label: 'Analytics', 
          active: isActive('/dashboard/analytics') 
        }
      );
    }
    
    // Settings link for all users
    links.push({ 
      to: '/dashboard/settings', 
      icon: <Settings className="h-5 w-5" />, 
      label: 'Settings', 
      active: isActive('/dashboard/settings') 
    });
    
    return links;
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="flex h-screen bg-accardme-background">
      {/* Sidebar */}
      <aside 
        className={`bg-white shadow-md transition-all duration-300 flex flex-col ${
          collapsed ? 'w-16' : 'w-64'
        } border-r border-gray-200`}
      >
        {/* Logo */}
        <div className="p-4 flex justify-between items-center border-b border-gray-200">
          {!collapsed && (
            <Link to="/" className="flex items-center">
              <img 
                src="/lovable-uploads/83c7b749-097f-4988-989c-9bcd7215993b.png" 
                alt="BodhBox" 
                className="h-8 w-8"
              />
              <span className="ml-2 font-bold text-accardme-purple">Bodbox</span>
            </Link>
          )}
          {collapsed && (
            <Link to="/" className="mx-auto">
              <img 
                src="/lovable-uploads/83c7b749-097f-4988-989c-9bcd7215993b.png" 
                alt="BodhBox" 
                className="h-8 w-8"
              />
            </Link>
          )}
          <button 
            onClick={() => setCollapsed(!collapsed)}
            className="p-1 rounded hover:bg-gray-100"
          >
            {collapsed ? (
              <ChevronRight className="h-5 w-5 text-gray-500" />
            ) : (
              <ChevronLeft className="h-5 w-5 text-gray-500" />
            )}
          </button>
        </div>

        {/* User info */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center">
            <Avatar>
              <AvatarImage src={user?.avatar} alt={user?.name} />
              <AvatarFallback className="bg-accardme-purple text-white">
                {getInitials(user?.name || '')}
              </AvatarFallback>
            </Avatar>
            {!collapsed && (
              <div className="ml-3">
                <p className="font-medium text-sm">{user.name}</p>
                <p className="text-xs text-gray-500 capitalize">{user.role}</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1 px-2">
            {getNavLinks().map((link, index) => (
              <li key={index}>
                <Link
                  to={link.to}
                  className={`flex items-center py-2 px-3 rounded-md ${
                    link.active
                      ? 'bg-accardme-purple-lighter text-accardme-purple'
                      : 'hover:bg-gray-100'
                  }`}
                >
                  <span className={collapsed ? 'mx-auto' : ''}>{link.icon}</span>
                  {!collapsed && <span className="ml-3">{link.label}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Cart link for students */}
        {user.role === 'student' && (
          <div className="p-3 border-t border-gray-200">
            <Link
              to="/dashboard/cart"
              className={`flex items-center py-2 px-3 rounded-md ${
                isActive('/dashboard/cart')
                  ? 'bg-accardme-purple-lighter text-accardme-purple'
                  : 'hover:bg-gray-100'
              }`}
            >
              <div className="relative">
                <ShoppingCart className={`h-5 w-5 ${collapsed ? 'mx-auto' : ''}`} />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full text-xs w-4 h-4 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </div>
              {!collapsed && <span className="ml-3">Cart</span>}
            </Link>
          </div>
        )}

        {/* Logout button */}
        <div className="p-3 border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="flex items-center py-2 px-3 w-full rounded-md hover:bg-gray-100"
          >
            <LogOut className={`h-5 w-5 text-red-500 ${collapsed ? 'mx-auto' : ''}`} />
            {!collapsed && <span className="ml-3 text-red-500">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top header */}
        <header className="bg-white shadow-sm border-b border-gray-200 h-16 flex items-center px-6">
          <h1 className="text-xl font-semibold text-gray-800">
            {location.pathname === '/dashboard' ? 'Dashboard' : 
              location.pathname.split('/').pop()?.split('-').map(
                word => word.charAt(0).toUpperCase() + word.slice(1)
              ).join(' ')}
          </h1>
          <div className="ml-auto flex items-center space-x-4">
            {user.role === 'student' && (
              <Link to="/dashboard/cart" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full text-xs w-4 h-4 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Link>
            )}
          </div>
        </header>

        {/* Page content */}
        <div className="flex-1 overflow-y-auto p-6 bg-accardme-background">
          {children}
        </div>
      </div>

      {/* AI Assistant Widget */}
      {!hideAIAssistant && <AIAssistantWidget />}
    </div>
  );
};
