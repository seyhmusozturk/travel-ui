import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { useLocations, useCreateLocation, useUpdateLocation, useDeleteLocation } from '@/hooks/useApi';
import { Location } from '@/types';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/common/Card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/common/Table';
import { LoadingSpinner, EmptyState, ErrorState } from '@/components/common/Badge';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/common/Dialog';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Edit, Trash2, Plus } from 'lucide-react';

const locationSchema = z.object({
  locationCode: z.string().min(1, 'Location code is required').transform(v => v.toUpperCase()),
  locationName: z.string().min(1, 'Location name is required'),
  cityName: z.string().min(1, 'City name is required'),
  countryName: z.string().min(1, 'Country name is required'),
  iata: z.string().optional(),
});

type LocationFormData = z.infer<typeof locationSchema>;

export const Locations: React.FC = () => {
  const navigate = useNavigate();
  const { role } = useAuth();
  const { data: locations, isLoading, error, refetch } = useLocations();
  const createMutation = useCreateLocation();
  const updateMutation = useUpdateLocation();
  const deleteMutation = useDeleteLocation();

  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm<LocationFormData>({
    resolver: zodResolver(locationSchema),
    defaultValues: {
      locationCode: '',
      locationName: '',
      cityName: '',
      countryName: '',
      iata: '',
    },
  });

  if (role !== 'ADMIN') {
    return (
      <div className="flex h-96 items-center justify-center">
        <EmptyState
          title="Access Denied"
          description="You don't have permission to access this page"
          icon="🔒"
        />
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-96 items-center justify-center">
        <ErrorState
          title="Failed to Load Locations"
          message="There was an error fetching locations. Please try again."
          onRetry={() => refetch()}
        />
      </div>
    );
  }

  const filteredLocations = (locations || []).filter(
    (loc) =>
      loc.locationCode?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      loc.locationName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      loc.cityName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenDialog = (location?: Location) => {
    if (location) {
      setEditingId(location.id);
      setValue('locationCode', location.locationCode);
      setValue('locationName', location.locationName);
      setValue('cityName', location.cityName);
      setValue('countryName', location.countryName);
      setValue('iata', location.iata || '');
    } else {
      setEditingId(null);
      reset();
    }
    setDialogOpen(true);
  };

  const onSubmit = async (data: LocationFormData) => {
    if (editingId) {
      await updateMutation.mutateAsync({ id: editingId, data });
    } else {
      await createMutation.mutateAsync(data);
    }
    setDialogOpen(false);
    reset();
  };

  const handleDelete = async () => {
    if (deleteId) {
      await deleteMutation.mutateAsync(deleteId);
      setDeleteId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Locations</h1>
          <p className="mt-1 text-gray-600">Manage travel locations and cities</p>
        </div>
        <Button onClick={() => handleOpenDialog()} size="lg" className="gap-2">
          <Plus size={20} />
          Add Location
        </Button>
      </div>

      {/* Search */}
      <Input
        placeholder="Search by code, name, or city..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Table */}
      {filteredLocations.length === 0 ? (
        <EmptyState
          title="No locations found"
          description={searchTerm ? 'Try adjusting your search criteria' : 'Add your first location to get started'}
          icon="📍"
        />
      ) : (
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Code</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>City</TableHead>
                <TableHead>Country</TableHead>
                <TableHead>IATA</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLocations.map((location) => (
                <TableRow key={location.id} interactive>
                  <TableCell className="font-mono font-semibold">{location.locationCode}</TableCell>
                  <TableCell>{location.locationName}</TableCell>
                  <TableCell>{location.cityName}</TableCell>
                  <TableCell>{location.countryName}</TableCell>
                  <TableCell>{location.iata || '-'}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => handleOpenDialog(location)}
                        className="rounded-lg p-2 hover:bg-blue-50"
                      >
                        <Edit size={18} className="text-blue-600" />
                      </button>
                      <button
                        onClick={() => setDeleteId(location.id)}
                        className="rounded-lg p-2 hover:bg-red-50"
                      >
                        <Trash2 size={18} className="text-red-600" />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}

      {/* Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingId ? 'Edit Location' : 'Add New Location'}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Location Code"
              placeholder="e.g., IST"
              {...register('locationCode')}
              error={errors.locationCode?.message}
            />
            <Input
              label="Location Name"
              placeholder="e.g., Istanbul International Airport"
              {...register('locationName')}
              error={errors.locationName?.message}
            />
            <Input
              label="City"
              placeholder="e.g., Istanbul"
              {...register('cityName')}
              error={errors.cityName?.message}
            />
            <Input
              label="Country"
              placeholder="e.g., Turkey"
              {...register('countryName')}
              error={errors.countryName?.message}
            />
            <Input
              label="IATA Code (Optional)"
              placeholder="e.g., IST"
              {...register('iata')}
            />
            <DialogFooter>
              <Button
                type="button"
                variant="secondary"
                onClick={() => setDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                loading={createMutation.isPending || updateMutation.isPending}
                disabled={createMutation.isPending || updateMutation.isPending}
              >
                {editingId ? 'Update' : 'Create'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={deleteId !== null}
        title="Delete Location"
        message="Are you sure you want to delete this location? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        isDangerous
        isLoading={deleteMutation.isPending}
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
};

Locations.displayName = 'Locations';
