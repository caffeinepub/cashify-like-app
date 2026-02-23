import { useState } from 'react';
import { useAvailableAccessories, useAccessoriesByCategory } from '../hooks/useQueries';
import AccessoryCard from '../components/AccessoryCard';
import { Alert, AlertDescription } from '../components/ui/alert';
import { ShoppingBag, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/button';

export default function BuyAccessories() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const { data: allAccessories, isLoading: loadingAll } = useAvailableAccessories();
  const { data: filteredAccessories, isLoading: loadingFiltered } = useAccessoriesByCategory(
    selectedCategory
  );

  const accessories = selectedCategory === 'All' 
    ? allAccessories || []
    : filteredAccessories || [];
  
  const isLoading = selectedCategory === 'All' ? loadingAll : loadingFiltered;

  const categories = ['All', 'Chargers', 'Cases', 'Screen Protectors', 'Earphones', 'Cables'];

  return (
    <div className="container py-12">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
            <ShoppingBag className="h-6 w-6 text-secondary" />
          </div>
          <div>
            <h1 className="text-4xl font-bold font-display">Buy Accessories</h1>
            <p className="text-muted-foreground text-lg">
              Quality accessories for your devices
            </p>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory === category ? 'bg-secondary hover:bg-secondary/90' : ''}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Loading accessories...</p>
        </div>
      ) : accessories.length === 0 ? (
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            No accessories available in this category. Check back soon!
          </AlertDescription>
        </Alert>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {accessories.map((accessory) => (
            <AccessoryCard key={accessory.accessoryId.toString()} accessory={accessory} />
          ))}
        </div>
      )}
    </div>
  );
}
