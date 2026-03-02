import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'destructive';
}

export const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = 'primary', ...props }, ref) => {
    const variantStyles = {
      primary: 'bg-blue-100 text-blue-800',
      secondary: 'bg-gray-100 text-gray-800',
      success: 'bg-green-100 text-green-800',
      warning: 'bg-yellow-100 text-yellow-800',
      destructive: 'bg-red-100 text-red-800',
    };

    return (
      <div
        ref={ref}
        className={cn('inline-flex items-center rounded-full px-3 py-1 text-sm font-medium', variantStyles[variant], className)}
        {...props}
      />
    );
  }
);

Badge.displayName = 'Badge';

export const LoadingSpinner: React.FC<{ size?: 'sm' | 'md' | 'lg' }> = ({ size = 'md' }) => {
  const sizeMap = {
    sm: 'h-4 w-4 border-2',
    md: 'h-8 w-8 border-3',
    lg: 'h-12 w-12 border-4',
  };

  return (
    <div className="flex items-center justify-center">
      <div className={cn('animate-spin rounded-full border-blue-600 border-t-transparent', sizeMap[size])} />
    </div>
  );
};

LoadingSpinner.displayName = 'LoadingSpinner';

export const EmptyState: React.FC<{ title: string; description: string; icon?: React.ReactNode }> = ({ title, description, icon }) => (
  <div className="flex flex-col items-center justify-center py-12 text-center">
    {icon && <div className="mb-4 text-4xl">{icon}</div>}
    <h3 className="mb-2 text-lg font-semibold text-gray-900">{title}</h3>
    <p className="text-gray-500">{description}</p>
  </div>
);

EmptyState.displayName = 'EmptyState';

export const ErrorState: React.FC<{ title: string; message: string; onRetry?: () => void }> = ({ title, message, onRetry }) => (
  <div className="flex flex-col items-center justify-center py-12 text-center">
    <div className="mb-4 text-4xl">⚠️</div>
    <h3 className="mb-2 text-lg font-semibold text-gray-900">{title}</h3>
    <p className="mb-6 text-gray-500">{message}</p>
    {onRetry && (
      <button onClick={onRetry} className="text-blue-600 hover:underline">
        Try Again
      </button>
    )}
  </div>
);

ErrorState.displayName = 'ErrorState';
