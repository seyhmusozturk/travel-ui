import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { cn } from '@/lib/utils';
import { Menu, X, MapPin, Truck, Route } from 'lucide-react';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

const navigationItems = [
  {
    label: 'Route Search',
    href: '/routes',
    icon: Route,
    requiredRoles: ['ADMIN', 'AGENCY'] as const,
  },
  {
    label: 'Locations',
    href: '/locations',
    icon: MapPin,
    requiredRoles: ['ADMIN'] as const,
  },
  {
    label: 'Transportations',
    href: '/transportations',
    icon: Truck,
    requiredRoles: ['ADMIN'] as const,
  },
];

export const Sidebar: React.FC<SidebarProps> = ({ open, onClose }) => {
  const { role } = useAuth();
  const location = useLocation();

  const visibleItems = navigationItems.filter(
    (item) => item.requiredRoles.includes(role as any)
  );

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-16 z-40 h-[calc(100vh-4rem)] w-64 border-r border-gray-200 bg-white p-6 transition-transform duration-300 lg:static lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        <nav className="space-y-2">
          {visibleItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.href;

            return (
              <Link
                key={item.href}
                to={item.href}
                onClick={onClose}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                )}
              >
                <Icon size={20} />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
};

interface TopbarProps {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export const Topbar: React.FC<TopbarProps> = ({ sidebarOpen, onToggleSidebar }) => {
  const { user, role, logout } = useAuth();

  return (
    <header className="sticky top-0 z-30 border-b border-gray-200 bg-white shadow-sm">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <button
            onClick={onToggleSidebar}
            className="lg:hidden"
          >
            {sidebarOpen ? (
              <X size={24} />
            ) : (
              <Menu size={24} />
            )}
          </button>
          <Link to="/" className="text-2xl font-bold text-blue-600">
            ✈️ Travel UI
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm font-medium text-gray-900">{user?.username}</p>
            <p className="text-xs text-gray-500">{role}</p>
          </div>
          <button
            onClick={logout}
            className="rounded-lg bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-100"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};
