import React, { useState, ReactNode } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
import { useAuth } from '@/features/auth/AuthContext';
import { Topbar, Sidebar } from '@/components/layout/Navigation';
import { Login } from '@/pages/Login';
import { Home } from '@/pages/Home';
import { Locations } from '@/pages/Locations';
import { Transportations } from '@/pages/Transportations';
import { RouteSearch } from '@/pages/Destinations';
import { NotFound } from '@/pages/NotFound';

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
});

// Protected Route Component
interface ProtectedRouteProps {
  children: ReactNode;
  requiredRoles?: Array<'ADMIN' | 'AGENCY'>;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, requiredRoles }) => {
  const { isAuthenticated, loading, role } = useAuth();

  if (loading) {
    return <div className="flex h-screen items-center justify-center">Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRoles && !requiredRoles.includes(role as any)) {
    return <Navigate to="/403" replace />;
  }

  return <>{children}</>;
};

// Layout Component
const Layout: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Topbar sidebarOpen={sidebarOpen} onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex flex-1">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
};

// Forbidden Page
const Forbidden: React.FC = () => (
  <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
    <div className="w-full max-w-md text-center">
      <h1 className="text-6xl font-bold text-red-600">403</h1>
      <h2 className="mt-4 text-3xl font-bold text-gray-900">Access Denied</h2>
      <p className="mt-2 text-gray-600">
        You don't have permission to access this resource.
      </p>
      <div className="mt-8">
        <a href="/routes" className="text-blue-600 hover:underline">
          Go to Route Search
        </a>
      </div>
    </div>
  </div>
);

// Main App Component
const AppRoutes: React.FC = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <div className="mb-4 inline-block h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/routes" element={<RouteSearch />} />
        <Route
          path="/locations"
          element={
            <ProtectedRoute requiredRoles={['ADMIN']}>
              <Locations />
            </ProtectedRoute>
          }
        />
        <Route
          path="/transportations"
          element={
            <ProtectedRoute requiredRoles={['ADMIN']}>
              <Transportations />
            </ProtectedRoute>
          }
        />
        <Route path="/403" element={<Forbidden />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
};

// Main App
const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <AppRoutes />
      </Router>
      <Toaster position="top-right" richColors />
    </QueryClientProvider>
  );
};

export default App;