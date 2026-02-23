import { useState } from 'react';
import { DeviceCategory } from '../backend';
import { useGetDevicesByCategory, useBrands, useModelsByBrand } from '../hooks/useQueries';
import CategoryFilter from '../components/CategoryFilter';
import DeviceCard from '../components/DeviceCard';
import { Button } from '../components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Label } from '../components/ui/label';
import { Loader2, X } from 'lucide-react';

export default function DeviceCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<DeviceCategory>(DeviceCategory.smartphones);
  const [selectedBrandId, setSelectedBrandId] = useState<bigint | null>(null);
  const [selectedModelId, setSelectedModelId] = useState<bigint | null>(null);

  const { data: devices, isLoading } = useGetDevicesByCategory(selectedCategory, selectedBrandId, selectedModelId);
  const { data: brands, isLoading: brandsLoading } = useBrands();
  const { data: models, isLoading: modelsLoading } = useModelsByBrand(selectedBrandId);

  // Filter models by selected category
  const filteredModels = models?.filter(model => model.category === selectedCategory);

  const handleClearFilters = () => {
    setSelectedBrandId(null);
    setSelectedModelId(null);
  };

  const handleBrandChange = (value: string) => {
    if (value === 'all') {
      setSelectedBrandId(null);
      setSelectedModelId(null);
    } else {
      setSelectedBrandId(BigInt(value));
      setSelectedModelId(null);
    }
  };

  const handleModelChange = (value: string) => {
    if (value === 'all') {
      setSelectedModelId(null);
    } else {
      setSelectedModelId(BigInt(value));
    }
  };

  return (
    <div className="container py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold font-display mb-4">Browse Devices</h1>
        <p className="text-muted-foreground text-lg">
          Select a category and choose your device to get an instant quote.
        </p>
      </div>

      <CategoryFilter selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} />

      <div className="mb-8 p-6 bg-card border border-border rounded-lg">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Filter by Brand & Model</h3>
          {(selectedBrandId !== null || selectedModelId !== null) && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleClearFilters}
              className="gap-2"
            >
              <X className="h-4 w-4" />
              Clear Filters
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="brand-filter">Brand</Label>
            <Select
              value={selectedBrandId?.toString() || 'all'}
              onValueChange={handleBrandChange}
              disabled={brandsLoading}
            >
              <SelectTrigger id="brand-filter">
                <SelectValue placeholder={brandsLoading ? "Loading brands..." : "All Brands"} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Brands</SelectItem>
                {brands?.map((brand) => (
                  <SelectItem key={brand.id.toString()} value={brand.id.toString()}>
                    {brand.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="model-filter">Model</Label>
            <Select
              value={selectedModelId?.toString() || 'all'}
              onValueChange={handleModelChange}
              disabled={!selectedBrandId || modelsLoading}
            >
              <SelectTrigger id="model-filter">
                <SelectValue placeholder={
                  !selectedBrandId 
                    ? "Select a brand first" 
                    : modelsLoading 
                    ? "Loading models..." 
                    : "All Models"
                } />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Models</SelectItem>
                {filteredModels?.map((model) => (
                  <SelectItem key={model.id.toString()} value={model.id.toString()}>
                    {model.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : devices && devices.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {devices.map((device) => (
            <DeviceCard key={device.id.toString()} device={device} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-muted-foreground text-lg">No devices found matching your filters.</p>
          <p className="text-sm text-muted-foreground mt-2">Try adjusting your filters or check back soon for more options!</p>
        </div>
      )}
    </div>
  );
}
