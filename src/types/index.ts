// ============================================================================
// Auth Types
// ============================================================================

export type UserRole = 'ADMIN' | 'AGENCY' | null;

export interface AuthCredentials {
  username: string;
  password: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: AuthUser | null;
  role: UserRole;
  loading: boolean;
  error: string | null;
}

export interface AuthUser {
  username: string;
  role: UserRole;
}

// ============================================================================
// Location Types
// ============================================================================

export interface Location {
  id: number;
  locationCode: string;
  locationName: string;
  cityName: string;
  countryName: string;
  iata?: string;
}

export interface CreateLocationRequest {
  locationCode: string;
  locationName: string;
  cityName: string;
  countryName: string;
  iata?: string;
}

export interface UpdateLocationRequest extends CreateLocationRequest {
  id: number;
}

// ============================================================================
// Transportation Types
// ============================================================================

export type TransportationType = 'FLIGHT' | 'BUS' | 'SUBWAY' | 'UBER';

export interface Transportation {
  id: number;
  originLocationId: number;
  destinationLocationId: number;
  type: TransportationType;
  operatingDays: number[]; // 1=Monday, 7=Sunday
  originLocation?: Location;
  destinationLocation?: Location;
}

export interface CreateTransportationRequest {
  originLocationId: number;
  destinationLocationId: number;
  type: TransportationType;
  operatingDays: number[];
}

export interface UpdateTransportationRequest extends CreateTransportationRequest {
  id: number;
}

// ============================================================================
// Route Types
// ============================================================================

export interface RouteSegment {
  transportationId: number;
  type: TransportationType;
  originCode: string;
  destinationCode: string;
}

export interface Route {
  id: number;
  segments: RouteSegment[];
}

export interface RouteSearchParams {
  originId: number;
  destinationId: number;
  date: string; // YYYY-MM-DD format
}

// ============================================================================
// API Response Types
// ============================================================================

export interface ApiErrorResponse {
  status: number;
  error: string;
  message: string;
  path?: string;
  violations?: Array<{
    field: string;
    message: string;
  }>;
  timestamp?: string;
}

export interface PaginatedResponse<T> {
  content: T[];
  pageable: {
    pageNumber: number;
    pageSize: number;
  };
  totalElements: number;
  totalPages: number;
  last: boolean;
  first: boolean;
  empty: boolean;
}

// ============================================================================
// Table State Types
// ============================================================================

export interface TableState {
  searchTerm: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  page?: number;
  pageSize?: number;
}