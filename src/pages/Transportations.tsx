import React, { useState } from 'react';
import { useAuth } from '@/features/auth/AuthContext';
import { useTransportations, useCreateTransportation, useUpdateTransportation, useDeleteTransportation, useLocations } from '@/hooks/useApi';
import { Transportation } from '@/types';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import { Select } from '@/components/common/Select';
import { Checkbox } from '@/components/common/Select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/common/Card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/common/Table';
import { LoadingSpinner, EmptyState, ErrorState } from '@/components/common/Badge';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/common/Dialog';
import { Badge } from '@/components/common/Badge';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Edit, Trash2, Plus } from 'lucide-react';
import { getTransportationTypeLabel, getDayName } from '@/lib/utils';

const transportationSchema = z.object({
  originLocationId: z.number().min(1, 'Origin location is required'),
  destinationLocationId: z.number().min(1, 'Destination location is required'),
  type: z.enum(['FLIGHT', 'BUS', 'SUBWAY', 'UBER']),
  operatingDays: z.array(z.number()).min(1, 'Select at least one operating day'),
}).refine(
  (data) => data.originLocationId !== data.destinationLocationId,
  {
    message: 'Origin and destination must be different',
    path: ['destinationLocationId'],
  }
);

type TransportationFormData = z.infer<typeof transportationSchema>;

const DAYS = [
  { number: 1, name: 'Monday' },
  { number: 2, name: 'Tuesday' },
  { number: 3, name: 'Wednesday' },
  { number: 4, name: 'Thursday' },
  { number: 5, name: 'Friday' },
  { number: 6, name: 'Saturday' },
  { number: 7, name: 'Sunday' },
];

export const Transportations: React.FC = () => {
  const { role } = useAuth();
  const { data: transportations, isLoading, error, refetch } = useTransportations();
  const { data: locations } = useLocations();
  const createMutation = useCreateTransportation();
  const updateMutation = useUpdateTransportation();
  const deleteMutation = useDeleteTransportation();

  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset, setValue, watch } = useForm<TransportationFormData>({
    resolver: zodResolver(transportationSchema),
    defaultValues: {
      originLocationId: 0,
      destinationLocationId: 0,
      type: 'FLIGHT',
      operatingDays: [],
    },
  });

  const operatingDays = watch('operatingDays');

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
          title="Failed to Load Transportations"
          message="There was an error fetching transportations. Please try again."
          onRetry={() => refetch()}
        />
      </div>
    );
  }

  const filteredTransportations = (transportations || []).filter((t) => {
    const originName = t.originLocation?.locationCode || '';
    const destName = t.destinationLocation?.locationCode || '';
    const term = searchTerm.toLowerCase();
    return originName.toLowerCase().includes(term) || destName.toLowerCase().includes(term);
  });

  const handleOpenDialog = (transportation?: Transportation) => {
    if (transportation) {
      setEditingId(transportation.id);
      setValue('originLocationId', transportation.originLocationId);
      setValue('destinationLocationId', transportation.destinationLocationId);
      setValue('type', transportation.type);
      setValue('operatingDays', transportation.operatingDays);
    } else {
      setEditingId(null);
      reset();
    }
    setDialogOpen(true);
  };

  const onSubmit = async (data: TransportationFormData) => {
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

  const handleDayToggle = (day: number) => {
    const days = operatingDays.includes(day)
      ? operatingDays.filter(d => d !== day)
      : [...operatingDays, day];
    setValue('operatingDays', days);
  };

  const locationOptions = (locations || []).map(loc => ({
    value: loc.id,
    label: `${loc.locationCode} - ${loc.locationName}`,
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Transportations</h1>
          <p className="mt-1 text-gray-600">Manage transportation routes and schedules</p>
        </div>
        <Button onClick={() => handleOpenDialog()} size="lg" className="gap-2">
          <Plus size={20} />
          Add Transportation
        </Button>
      </div>

      {/* Search */}
      <Input
        placeholder="Search by origin or destination code..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Table */}
      {filteredTransportations.length === 0 ? (
        <EmptyState
          title="No transportations found"
          description={searchTerm ? 'Try adjusting your search criteria' : 'Add your first transportation to get started'}
          icon="🚌"
        />
      ) : (
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Type</TableHead>
                <TableHead>Origin</TableHead>
                <TableHead>Destination</TableHead>
                <TableHead>Operating Days</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTransportations.map((transport) => (
                <TableRow key={transport.id} interactive>
                  <TableCell>
                    <Badge variant="primary" className="w-fit">
                      {getTransportationTypeLabel(transport.type)}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono">
                    {transport.originLocation?.locationCode}
                  </TableCell>
                  <TableCell className="font-mono">
                    {transport.destinationLocation?.locationCode}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      {transport.operatingDays.map(day => (
                        <span
                          key={day}
                          className="rounded bg-gray-100 px-2 py-1 text-xs font-medium"
                        >
                          {getDayName(day).substring(0, 3)}
                        </span>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => handleOpenDialog(transport)}
                        className="rounded-lg p-2 hover:bg-blue-50"
                      >
                        <Edit size={18} className="text-blue-600" />
                      </button>
                      <button
                        onClick={() => setDeleteId(transport.id)}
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
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editingId ? 'Edit Transportation' : 'Add New Transportation'}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Select
              label="Origin Location"
              options={locationOptions}
              {...register('originLocationId', { valueAsNumber: true })}
              error={errors.originLocationId?.message}
            />
            <Select
              label="Destination Location"
              options={locationOptions}
              {...register('destinationLocationId', { valueAsNumber: true })}
              error={errors.destinationLocationId?.message}
            />
            <Select
              label="Transportation Type"
              options={[
                { value: 'FLIGHT', label: '✈️ Flight' },
                { value: 'BUS', label: '🚌 Bus' },
                { value: 'SUBWAY', label: '🚆 Subway' },
                { value: 'UBER', label: '🚗 Uber' },
              ]}
              {...register('type')}
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Operating Days
              </label>
              <div className="grid grid-cols-2 gap-3">
                {DAYS.map(day => (
                  <Checkbox
                    key={day.number}
                    label={day.name}
                    checked={operatingDays.includes(day.number)}
                    onChange={() => handleDayToggle(day.number)}
                  />
                ))}
              </div>
              {errors.operatingDays && (
                <p className="mt-2 text-xs text-red-500">{errors.operatingDays.message}</p>
              )}
            </div>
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
        title="Delete Transportation"
        message="Are you sure you want to delete this transportation? This action cannot be undone."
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

Transportations.displayName = 'Transportations';
