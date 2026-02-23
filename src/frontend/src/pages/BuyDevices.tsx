import { useState } from 'react';
import { useAvailableDevices, useAvailableDevicesByCategoryAndGrade } from '../hooks/useQueries';
import { DeviceCategory, RefurbishmentGrade } from '../backend';
import CategoryFilter from '../components/CategoryFilter';
import GradeFilter from '../components/GradeFilter';
import PurchaseDeviceCard from '../components/PurchaseDeviceCard';
import { Alert, AlertDescription } from '../components/ui/alert';
import { ShoppingBag, AlertCircle } from 'lucide-react';

export default function BuyDevices() {
  const [selectedCategory, setSelectedCategory] = useState<DeviceCategory>(DeviceCategory.smartphones);
  const [selectedGrade, setSelectedGrade] = useState<RefurbishmentGrade | 'all'>('all');

  const { data: allDevices, isLoading: loadingAll } = useAvailableDevices();
  const { data: filteredDevices, isLoading: loadingFiltered } = useAvailableDevicesByCategoryAndGrade(
    selectedCategory,
    selectedGrade as RefurbishmentGrade
  );

  const devices = selectedGrade === 'all' 
    ? (allDevices || []).filter(d => d.category === selectedCategory)
    : filteredDevices || [];
  
  const isLoading = selectedGrade === 'all' ? loadingAll : loadingFiltered;

  return (
    <div className="container py-12">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
            <ShoppingBag className="h-6 w-6 text-secondary" />
          </div>
          <div>
            <h1 className="text-4xl font-bold font-display">Buy Refurbished Devices</h1>
            <p className="text-muted-foreground text-lg">
              Quality refurbished electronics with warranty
            </p>
          </div>
        </div>
      </div>

      <CategoryFilter selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} />

      <GradeFilter selectedGrade={selectedGrade} onGradeChange={setSelectedGrade} />

      {isLoading ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Loading devices...</p>
        </div>
      ) : devices.length === 0 ? (
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            No devices available in this category and grade. Check back soon!
          </AlertDescription>
        </Alert>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {devices.map((device) => (
            <PurchaseDeviceCard key={device.id.toString()} device={device} />
          ))}
        </div>
      )}
    </div>
  );
}
