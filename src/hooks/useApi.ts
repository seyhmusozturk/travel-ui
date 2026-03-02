import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { locationAPI, transportationAPI, routeAPI } from '@/services/api';
import { Location, Transportation, Route } from '@/types';
import { toast } from 'sonner';

// ============================================================================
// Locations Hooks
// ============================================================================

export const useLocations = () => {
  return useQuery({
    queryKey: ['locations'],
    queryFn: async () => {
      const response = await locationAPI.getAll();
      return response.data as Location[];
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1,
  });
};

export const useLocation = (id: number) => {
  return useQuery({
    queryKey: ['locations', id],
    queryFn: async () => {
      const response = await locationAPI.getById(id);
      return response.data as Location;
    },
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

export const useCreateLocation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: any) => {
      const response = await locationAPI.create(data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['locations'] });
      toast.success('Location created successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to create location';
      toast.error(message);
    },
  });
};

export const useUpdateLocation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: any }) => {
      const response = await locationAPI.update(id, data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['locations'] });
      toast.success('Location updated successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to update location';
      toast.error(message);
    },
  });
};

export const useDeleteLocation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      await locationAPI.delete(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['locations'] });
      toast.success('Location deleted successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to delete location';
      toast.error(message);
    },
  });
};

// ============================================================================
// Transportations Hooks
// ============================================================================

export const useTransportations = () => {
  return useQuery({
    queryKey: ['transportations'],
    queryFn: async () => {
      const response = await transportationAPI.getAll();
      return response.data as Transportation[];
    },
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });
};

export const useTransportation = (id: number) => {
  return useQuery({
    queryKey: ['transportations', id],
    queryFn: async () => {
      const response = await transportationAPI.getById(id);
      return response.data as Transportation;
    },
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

export const useCreateTransportation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: any) => {
      const response = await transportationAPI.create(data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transportations'] });
      toast.success('Transportation created successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to create transportation';
      toast.error(message);
    },
  });
};

export const useUpdateTransportation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: any }) => {
      const response = await transportationAPI.update(id, data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transportations'] });
      toast.success('Transportation updated successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to update transportation';
      toast.error(message);
    },
  });
};

export const useDeleteTransportation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      await transportationAPI.delete(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transportations'] });
      toast.success('Transportation deleted successfully');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Failed to delete transportation';
      toast.error(message);
    },
  });
};

// ============================================================================
// Routes Hooks
// ============================================================================

export const useRouteSearch = (
  originId: number | null,
  destinationId: number | null,
  date: string | null
) => {
  return useQuery({
    queryKey: ['routes', originId, destinationId, date],
    queryFn: async () => {
      if (!originId || !destinationId || !date) {
        return [];
      }
      const response = await routeAPI.search(originId, destinationId, date);
      return response.data as Route[];
    },
    enabled: !!originId && !!destinationId && !!date,
    staleTime: 2 * 60 * 1000, // 2 minutes
    retry: 1,
  });
};
