import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/common/Card';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login, loading: authLoading, error: authError } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('Please fill in both username and password');
      return;
    }

    try {
      setLoading(true);
      await login(username, password);
      navigate('/routes');
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-blue-600">✈️</h1>
          <h2 className="mt-4 text-3xl font-bold text-gray-900">Travel UI</h2>
          <p className="mt-2 text-gray-600">Welcome back</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Sign In</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {(error || authError) && (
                <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
                  {error || authError}
                </div>
              )}

              <Input
                label="Username"
                placeholder="admin or agency"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={loading || authLoading}
                autoComplete="username"
              />

              <Input
                label="Password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading || authLoading}
                autoComplete="current-password"
              />

              <Button
                type="submit"
                className="w-full"
                loading={loading || authLoading}
                disabled={loading || authLoading}
              >
                Sign In
              </Button>

              <div className="space-y-2 border-t border-gray-200 pt-4 text-xs text-gray-600">
                <p className="font-semibold">Demo Credentials:</p>
                <p>👤 Admin: admin / admin123</p>
                <p>👤 Agency: agency / agency123</p>
              </div>
            </form>
          </CardContent>
        </Card>

        <p className="mt-6 text-center text-sm text-gray-600">
          Spring Boot Travel Case Study Frontend
        </p>
      </div>
    </div>
  );
};

Login.displayName = 'Login';
