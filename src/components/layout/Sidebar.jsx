import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { LayoutDashboard, CheckSquare, FolderKanban, User, Shield, Users, LogOut } from 'lucide-react';
import clsx from 'clsx';

const Sidebar = () => {
  const { user, logout, isAdmin } = useAuth();

  const getInitials = (name) => {
    return name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U';
  };

  const navItems = [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { label: 'My Tasks', icon: CheckSquare, path: '/tasks' },
    { label: 'Projects', icon: FolderKanban, path: '/projects' },
    { label: 'Profile', icon: User, path: '/profile' },
  ];

  const adminItems = [
    { label: 'Admin Panel', icon: Shield, path: '/admin' },
    { label: 'All Users', icon: Users, path: '/admin/users' },
  ];

  return (
    <div className="w-64 bg-sidebar text-white h-screen flex flex-col fixed left-0 top-0 overflow-y-auto">
      <div className="p-6">
        <h1 className="text-2xl font-bold tracking-wider text-primary mb-8 text-indigo-400">TaskFlow</h1>
        
        <div className="flex items-center space-x-4 mb-8">
          <div className="h-10 w-10 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-lg">
            {getInitials(user?.name)}
          </div>
          <div>
            <p className="font-medium truncate max-w-[120px]">{user?.name}</p>
            <span className="text-xs bg-indigo-800 text-indigo-200 px-2 py-0.5 rounded-full capitalize">
              {user?.role}
            </span>
          </div>
        </div>
      </div>

      <div className="flex-1 px-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              clsx(
                'flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors',
                isActive ? 'bg-primary text-white' : 'text-indigo-200 hover:bg-indigo-900/50 hover:text-white'
              )
            }
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}

        {isAdmin && (
          <>
            <div className="pt-6 pb-2 px-4">
              <p className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">
                Admin
              </p>
            </div>
            {adminItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  clsx(
                    'flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors',
                    isActive ? 'bg-primary text-white' : 'text-indigo-200 hover:bg-indigo-900/50 hover:text-white'
                  )
                }
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </NavLink>
            ))}
          </>
        )}
      </div>

      <div className="p-4 mt-auto border-t border-indigo-800">
        <button
          onClick={logout}
          className="flex items-center space-x-3 px-4 py-3 w-full rounded-lg text-indigo-200 hover:bg-red-500/10 hover:text-red-400 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
