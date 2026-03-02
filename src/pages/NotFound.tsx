import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { Button } from '@/components/common/Button';
import { Card, CardContent } from '@/components/common/Card';

export const NotFound: React.FC = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="w-full max-w-md text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-blue-600">404</h1>
          <h2 className="mt-4 text-3xl font-bold text-gray-900">Page Not Found</h2>
          <p className="mt-2 text-gray-600">
            The page you're looking for doesn't exist.
          </p>
        </div>

        <Card>
          <CardContent className="py-6">
            <Link to={isAuthenticated ? '/routes' : '/login'}>
              <Button className="w-full">
                {isAuthenticated ? 'Go to Route Search' : 'Go to Login'}
              </Button>
            </Link>
          </CardContent>
        </Card>

        <p className="mt-6 text-sm text-gray-600">
          Lost? <Link to={isAuthenticated ? '/routes' : '/login'} className="text-blue-600 hover:underline">Go back home</Link>
        </p>
      </div>
    </div>
  );
};

NotFound.displayName = 'NotFound';
