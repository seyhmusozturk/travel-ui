import React, { useState } from 'react';
import { useLocations, useRouteSearch } from '@/hooks/useApi';
import { Route } from '@/types';
import { Button } from '@/components/common/Button';
import { Select } from '@/components/common/Select';
import { Input } from '@/components/common/Input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/common/Card';
import { LoadingSpinner, EmptyState, ErrorState } from '@/components/common/Badge';
import { Badge } from '@/components/common/Badge';
import { formatDate, getTransportationTypeLabel } from '@/lib/utils';
import { Search, ArrowRight } from 'lucide-react';

export const RouteSearch: React.FC = () => {
  const { data: locations, isLoading: locationsLoading } = useLocations();
  const [originId, setOriginId] = useState<number | null>(null);
  const [destinationId, setDestinationId] = useState<number | null>(null);
  const [date, setDate] = useState<string>(formatDate(new Date()));
  const [hasSearched, setHasSearched] = useState(false);

  const { data: routes, isLoading, error, refetch } = useRouteSearch(originId, destinationId, date);

  const locationOptions = (locations || []).map(loc => ({
    value: loc.id,
    label: `${loc.locationCode} - ${loc.locationName} (${loc.cityName})`,
  }));

  const handleSearch = () => {
    if (originId && destinationId && originId !== destinationId && date) {
      setHasSearched(true);
    }
  };

  const handleReset = () => {
    setOriginId(null);
    setDestinationId(null);
    setDate(formatDate(new Date()));
    setHasSearched(false);
  };

  if (locationsLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Route Search</h1>
        <p className="mt-1 text-gray-600">Find the best routes for your journey</p>
      </div>

      {/* Search Card */}
      <Card>
        <CardHeader>
          <CardTitle>Search Criteria</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <Select
              label="Origin"
              options={locationOptions}
              value={originId || ''}
              onChange={(e) => setOriginId(e.target.value ? Number(e.target.value) : null)}
            />
            <Select
              label="Destination"
              options={locationOptions}
              value={destinationId || ''}
              onChange={(e) => setDestinationId(e.target.value ? Number(e.target.value) : null)}
            />
            <Input
              label="Date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              onClick={handleSearch}
              className="gap-2"
              disabled={!originId || !destinationId || originId === destinationId || !date}
            >
              <Search size={20} />
              Search
            </Button>
            <Button
              onClick={handleReset}
              variant="secondary"
            >
              Reset
            </Button>
          </div>

          {originId === destinationId && originId && (
            <div className="rounded-lg bg-yellow-50 p-3 text-sm text-yellow-700">
              ⚠️ Origin and destination must be different
            </div>
          )}
        </CardContent>
      </Card>

      {/* Results */}
      {!hasSearched ? (
        <EmptyState
          title="Ready to search"
          description="Select your origin, destination, and travel date to find available routes"
          icon="🔍"
        />
      ) : isLoading ? (
        <div className="flex h-96 items-center justify-center">
          <LoadingSpinner size="lg" />
        </div>
      ) : error ? (
        <ErrorState
          title="Search Failed"
          message="There was an error searching for routes. Please try again."
          onRetry={() => refetch()}
        />
      ) : !routes || routes.length === 0 ? (
        <EmptyState
          title="No routes found"
          description="No available routes match your search criteria. Try different dates or locations."
          icon="✈️"
        />
      ) : (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900">
            Found {routes.length} route{routes.length !== 1 ? 's' : ''}
          </h2>

          {routes.map((route, routeIndex) => (
            <Card key={route.id} hoverable>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-sm text-gray-600">From</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {route.segments[0]?.originCode}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <ArrowRight size={28} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">To</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {route.segments[route.segments.length - 1]?.destinationCode}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="success">
                      {route.segments.length} {route.segments.length === 1 ? 'Segment' : 'Segments'}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {route.segments.map((segment, segmentIndex) => (
                    <div key={segmentIndex} className="flex items-center gap-4 rounded-lg bg-gray-50 p-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <Badge variant="primary">
                            {getTransportationTypeLabel(segment.type)}
                          </Badge>
                        </div>
                        <p className="mt-2 text-sm text-gray-600">
                          {segment.originCode} <ArrowRight className="mx-2 inline" size={16} /> {segment.destinationCode}
                        </p>
                      </div>
                      {segmentIndex < route.segments.length - 1 && (
                        <div className="text-center">
                          <span className="text-xs font-semibold text-gray-500">CONTINUE</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

RouteSearch.displayName = 'RouteSearch';