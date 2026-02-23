import { useState } from 'react';
import { Card, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ShoppingCart } from 'lucide-react';
import type { Accessory } from '../backend';
import AccessoryPurchaseModal from './AccessoryPurchaseModal';

interface AccessoryCardProps {
  accessory: Accessory;
}

export default function AccessoryCard({ accessory }: AccessoryCardProps) {
  const [showModal, setShowModal] = useState(false);

  const getCategoryColor = (category: string) => {
    const colorMap: Record<string, string> = {
      Chargers: 'bg-warning/10 text-warning hover:bg-warning/20',
      Cases: 'bg-info/10 text-info hover:bg-info/20',
      'Screen Protectors': 'bg-success/10 text-success hover:bg-success/20',
      Earphones: 'bg-accent/20 text-accent-foreground hover:bg-accent/30',
      Cables: 'bg-secondary/10 text-secondary hover:bg-secondary/20',
    };
    return colorMap[category] || 'bg-muted text-muted-foreground';
  };

  const getAccessoryImage = (category: string) => {
    const imageMap: Record<string, string> = {
      Chargers: '/assets/generated/charger.dim_300x300.png',
      Cases: '/assets/generated/case.dim_300x300.png',
      'Screen Protectors': '/assets/generated/screen-protector.dim_300x300.png',
      Earphones: '/assets/generated/earphones.dim_300x300.png',
      Cables: '/assets/generated/cable.dim_300x300.png',
    };
    return imageMap[category] || imageMap.Chargers;
  };

  const imageUrl = accessory.imageUrl || getAccessoryImage(accessory.category);
  const isOutOfStock = accessory.stockQuantity === 0n;

  return (
    <>
      <Card 
        className="group hover:shadow-card transition-all hover:-translate-y-1 border-2 hover:border-secondary cursor-pointer"
        onClick={() => !isOutOfStock && setShowModal(true)}
      >
        <CardContent className="p-6">
          <div className="aspect-square rounded-lg bg-muted/50 mb-4 flex items-center justify-center overflow-hidden relative">
            <img
              src={imageUrl}
              alt={accessory.name}
              className={`w-full h-full object-contain p-4 group-hover:scale-110 transition-transform ${isOutOfStock ? 'opacity-50' : ''}`}
            />
            {isOutOfStock && (
              <div className="absolute inset-0 flex items-center justify-center bg-background/80">
                <Badge variant="secondary" className="bg-muted text-muted-foreground">
                  Out of Stock
                </Badge>
              </div>
            )}
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Badge variant="secondary" className={getCategoryColor(accessory.category)}>
                {accessory.category}
              </Badge>
              {!isOutOfStock && (
                <span className="text-xs text-success font-medium">In Stock</span>
              )}
            </div>
            <h3 className="font-semibold text-lg line-clamp-2 group-hover:text-secondary transition-colors">
              {accessory.name}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {accessory.description}
            </p>
            <div className="flex items-baseline gap-2">
              <p className="text-2xl font-bold text-secondary">
                ${(Number(accessory.price) / 100).toFixed(2)}
              </p>
            </div>
            {accessory.compatibleDeviceCategories.length > 0 && (
              <p className="text-xs text-muted-foreground">
                Compatible: {accessory.compatibleDeviceCategories.join(', ')}
              </p>
            )}
          </div>
        </CardContent>
        <CardFooter className="p-6 pt-0">
          <Button 
            className="w-full gap-2 bg-secondary hover:bg-secondary/90"
            onClick={(e) => {
              e.stopPropagation();
              setShowModal(true);
            }}
            disabled={isOutOfStock}
          >
            <ShoppingCart className="h-4 w-4" />
            {isOutOfStock ? 'Out of Stock' : 'Buy Now'}
          </Button>
        </CardFooter>
      </Card>

      {!isOutOfStock && (
        <AccessoryPurchaseModal 
          accessory={accessory}
          open={showModal}
          onOpenChange={setShowModal}
        />
      )}
    </>
  );
}
