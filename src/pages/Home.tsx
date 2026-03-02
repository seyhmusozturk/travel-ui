import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { MapPin, Truck, Route } from 'lucide-react';
import { useLocations, useTransportations } from '@/hooks/useApi';

export const Home: React.FC = () => {
  const { user, role } = useAuth();
  const { data: locations } = useLocations();
  const { data: transportations } = useTransportations();

  const isAdmin = role === 'ADMIN';

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <h1 className="text-4xl font-bold text-gray-900">
          Welcome, {user?.username}! 👋
        </h1>
        <p className="mt-2 text-lg text-gray-600">
          You're logged in as <span className="font-semibold text-blue-600">{role}</span>
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card hoverable>
          <CardContent className="flex items-center gap-4 py-6">
            <div className="rounded-lg bg-blue-100 p-3">
              <MapPin size={32} className="text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Locations</p>
              <p className="text-2xl font-bold text-gray-900">{locations?.length || 0}</p>
            </div>
          </CardContent>
        </Card>

        {isAdmin && (
          <Card hoverable>
            <CardContent className="flex items-center gap-4 py-6">
              <div className="rounded-lg bg-green-100 p-3">
                <Truck size={32} className="text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Transportations</p>
                <p className="text-2xl font-bold text-gray-900">{transportations?.length || 0}</p>
              </div>
            </CardContent>
          </Card>
        )}

        <Card hoverable>
          <CardContent className="flex items-center gap-4 py-6">
            <div className="rounded-lg bg-purple-100 p-3">
              <Route size={32} className="text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Available Features</p>
              <p className="text-2xl font-bold text-gray-900">{isAdmin ? '3' : '1'}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="mb-4 text-2xl font-bold text-gray-900">Quick Actions</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Link to="/routes">
            <Card hoverable className="h-full cursor-pointer transition-all hover:shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🔍</span>
                  Search Routes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Find the best routes for your travel needs</p>
              </CardContent>
            </Card>
          </Link>

          {isAdmin && (
            <>
              <Link to="/locations">
                <Card hoverable className="h-full cursor-pointer transition-all hover:shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <span className="text-2xl">📍</span>
                      Manage Locations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">Create and manage travel locations</p>
                  </CardContent>
                </Card>
              </Link>

              <Link to="/transportations">
                <Card hoverable className="h-full cursor-pointer transition-all hover:shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <span className="text-2xl">🚌</span>
                      Manage Transportations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">Configure transportation routes and schedules</p>
                  </CardContent>
                </Card>
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>📚 About This App</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-gray-600">
            <p>Travel UI is a modern React SPA frontend for managing travel routes and transportations.</p>
            <p>Built with React, TypeScript, TailwindCSS, and React Query for optimal performance and user experience.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>🔐 Your Role</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-gray-600">
            {isAdmin ? (
              <>
                <p>✅ You have <strong>Admin</strong> access</p>
                <p>You can manage all features including locations, transportations, and route searching.</p>
              </>
            ) : (
              <>
                <p>✅ You have <strong>Agency</strong> access</p>
                <p>You can search for routes and plan travel itineraries.</p>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

Home.displayName = 'Home';