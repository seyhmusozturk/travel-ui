import clsx, { type ClassValue } from 'clsx';

/**
 * Utility function to merge class names (uses clsx for conditional classes)
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/**
 * Format date to YYYY-MM-DD format
 */
export function formatDate(date: Date | string): string {
  if (typeof date === 'string') {
    return date;
  }
  return date.toISOString().split('T')[0];
}

/**
 * Parse date string to Date object
 */
export function parseDate(dateString: string): Date {
  return new Date(dateString + 'T00:00:00');
}

/**
 * Get day name from day number (1=Monday, 7=Sunday)
 */
export function getDayName(dayNumber: number): string {
  const days = ['', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  return days[dayNumber] || '';
}

/**
 * Get transportation type display name
 */
export function getTransportationTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    FLIGHT: '✈️ Flight',
    BUS: '🚌 Bus',
    SUBWAY: '🚆 Subway',
    UBER: '🚗 Uber',
  };
  return labels[type] || type;
}

/**
 * Get transportation type color
 */
export function getTransportationTypeColor(type: string): string {
  const colors: Record<string, string> = {
    FLIGHT: 'bg-blue-100 text-blue-800',
    BUS: 'bg-green-100 text-green-800',
    SUBWAY: 'bg-purple-100 text-purple-800',
    UBER: 'bg-yellow-100 text-yellow-800',
  };
  return colors[type] || 'bg-gray-100 text-gray-800';
}

/**
 * Encode credentials to Base64 for Basic Auth
 */
export function encodeBasicAuth(username: string, password: string): string {
  return btoa(`${username}:${password}`);
}

/**
 * Check if error response contains violations (validation errors)
 */
export function hasValidationErrors(error: any): boolean {
  return error?.response?.data?.violations && error.response.data.violations.length > 0;
}

/**
 * Get validation error messages
 */
export function getValidationErrors(error: any): Record<string, string> {
  const violations = error?.response?.data?.violations || [];
  const errors: Record<string, string> = {};
  
  violations.forEach((v: any) => {
    errors[v.field] = v.message;
  });
  
  return errors;
}

/**
 * Get error message from API error response
 */
export function getErrorMessage(error: any): string {
  if (error?.response?.data?.message) {
    return error.response.data.message;
  }
  if (error?.message) {
    return error.message;
  }
  return 'An unexpected error occurred';
}
