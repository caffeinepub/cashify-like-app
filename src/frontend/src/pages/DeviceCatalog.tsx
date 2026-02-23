import { useState } from 'react';
import { DeviceCategory } from '../backend';
import { useGetDevicesByCategory } from '../hooks/useQueries';
import CategoryFilter from '../components/CategoryFilter';
import DeviceCard from '../components/DeviceCard';
import { Loader2 } from 'lucide-react';

export default function DeviceCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<DeviceCategory>(DeviceCategory.smartphones);
  const { data: devices, isLoading } = useGetDevicesByCategory(selectedCategory);

  return (
    <div className="container py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold font-display mb-4">Browse Devices</h1>
        <p className="text-muted-foreground text-lg">
          Select a category and choose your device to get an instant quote.
        </p>
      </div>

      <CategoryFilter selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} />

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
          <p className="text-muted-foreground text-lg">No devices found in this category.</p>
          <p className="text-sm text-muted-foreground mt-2">Check back soon for more options!</p>
        </div>
      )}
    </div>
  );
}

