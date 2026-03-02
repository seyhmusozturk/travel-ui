import axios, { AxiosInstance, AxiosError } from 'axios';
import { ApiErrorResponse } from '@/types';
import { encodeBasicAuth, getErrorMessage } from '@/lib/utils';
import { toast } from 'sonner';

const API_BASE_URL = '/api';

class ApiClient {
  private client: AxiosInstance;
  private credentials: { username: string; password: string } | null = null;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError<ApiErrorResponse>) => {
        const status = error.response?.status;

        if (status === 401) {
          // Clear auth state and redirect to login
          localStorage.removeItem('auth_credentials');
          localStorage.removeItem('user_role');
          window.location.href = '/login';
          toast.error('Session expired. Please login again.');
        } else if (status === 403) {
          toast.error('You do not have permission to access this resource.');
        }

        return Promise.reject(error);
      }
    );
  }

  /**
   * Set authentication credentials
   */
  setAuth(username: string, password: string) {
    this.credentials = { username, password };
    const encodedAuth = encodeBasicAuth(username, password);
    this.client.defaults.headers.common['Authorization'] = `Basic ${encodedAuth}`;
  }

  /**
   * Clear authentication
   */
  clearAuth() {
    this.credentials = null;
    delete this.client.defaults.headers.common['Authorization'];
  }

  /**
   * Get current credentials
   */
  getCredentials() {
    return this.credentials;
  }

  /**
   * GET request
   */
  async get<T>(url: string, config = {}) {
    return this.client.get<T>(url, config);
  }

  /**
   * POST request
   */
  async post<T>(url: string, data?: any, config = {}) {
    return this.client.post<T>(url, data, config);
  }

  /**
   * PUT request
   */
  async put<T>(url: string, data?: any, config = {}) {
    return this.client.put<T>(url, data, config);
  }

  /**
   * DELETE request
   */
  async delete<T>(url: string, config = {}) {
    return this.client.delete<T>(url, config);
  }

  /**
   * Check if user has access to a specific endpoint
   */
  async checkAccess(url: string): Promise<boolean> {
    try {
      const response = await this.client.head(url);
      return response.status === 200;
    } catch (error: any) {
      if (error.response?.status === 403) {
        return false;
      }
      throw error;
    }
  }
}

export const apiClient = new ApiClient();

// ============================================================================
// Location API
// ============================================================================

export const locationAPI = {
  getAll: () => apiClient.get('/locations'),
  getById: (id: number) => apiClient.get(`/locations/${id}`),
  create: (data: any) => apiClient.post('/locations', data),
  update: (id: number, data: any) => apiClient.put(`/locations/${id}`, data),
  delete: (id: number) => apiClient.delete(`/locations/${id}`),
};

// ============================================================================
// Transportation API
// ============================================================================

export const transportationAPI = {
  getAll: () => apiClient.get('/transportations'),
  getById: (id: number) => apiClient.get(`/transportations/${id}`),
  create: (data: any) => apiClient.post('/transportations', data),
  update: (id: number, data: any) => apiClient.put(`/transportations/${id}`, data),
  delete: (id: number) => apiClient.delete(`/transportations/${id}`),
};

// ============================================================================
// Route API
// ============================================================================

export const routeAPI = {
  search: (originId: number, destinationId: number, date: string) =>
    apiClient.get('/routes', {
      params: {
        originId,
        destinationId,
        date,
      },
    }),
};

export default apiClient;