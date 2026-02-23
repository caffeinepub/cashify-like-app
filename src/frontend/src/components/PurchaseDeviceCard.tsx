import { useState } from 'react';
import { Card, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ShoppingCart } from 'lucide-react';
import type { Device } from '../backend';
import { useBrands } from '../hooks/useQueries';
import PurchaseDetailsModal from './PurchaseDetailsModal';

interface PurchaseDeviceCardProps {
  device: Device;
}

export default function PurchaseDeviceCard({ device }: PurchaseDeviceCardProps) {
  const [showModal, setShowModal] = useState(false);
  const { data: brands } = useBrands();

  const getCategoryIcon = (category: string) => {
    const categoryMap: Record<string, string> = {
      smartphones: '/assets/generated/smartphone-icon.dim_256x256.png',
      laptops: '/assets/generated/laptop-icon.dim_256x256.png',
      tablets: '/assets/generated/tablet-icon.dim_256x256.png',
      smartwatches: '/assets/generated/smartwatch-icon.dim_256x256.png',
    };
    return categoryMap[category] || categoryMap.smartphones;
  };

  const getGradeLabel = (grade: string) => {
    const gradeMap: Record<string, string> = {
      likeNew: 'Like New',
      good: 'Good',
      fair: 'Fair',
    };
    return gradeMap[grade] || grade;
  };

  const getGradeColor = (grade: string) => {
    const colorMap: Record<string, string> = {
      likeNew: 'bg-success/10 text-success hover:bg-success/20',
      good: 'bg-info/10 text-info hover:bg-info/20',
      fair: 'bg-warning/10 text-warning hover:bg-warning/20',
    };
    return colorMap[grade] || 'bg-muted text-muted-foreground';
  };

  const brandName = brands?.find(b => b.id === device.brandId)?.name || 'Unknown Brand';
  const imageUrl = device.imageUrl || getCategoryIcon(device.category);

  return (
    <>
      <Card 
        className="group hover:shadow-card transition-all hover:-translate-y-1 border-2 hover:border-secondary cursor-pointer"
        onClick={() => setShowModal(true)}
      >
        <CardContent className="p-6">
          <div className="aspect-square rounded-lg bg-muted/50 mb-4 flex items-center justify-center overflow-hidden relative">
            <img
              src={imageUrl}
              alt={device.name}
              className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform"
            />
            <div className="absolute top-2 right-2">
              <img 
                src="/assets/generated/refurbished-badge.dim_64x64.png" 
                alt="Refurbished" 
                className="w-8 h-8"
              />
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground font-medium">{brandName}</p>
              <Badge variant="secondary" className={getGradeColor(device.refurbishmentGrade)}>
                {getGradeLabel(device.refurbishmentGrade)}
              </Badge>
            </div>
            <h3 className="font-semibold text-lg line-clamp-2 group-hover:text-secondary transition-colors">
              {device.name}
            </h3>
            <div className="flex items-baseline gap-2">
              <p className="text-2xl font-bold text-secondary">
                ${device.purchasePrice.toFixed(2)}
              </p>
            </div>
            <p className="text-xs text-muted-foreground">
              {device.warrantyInfo}
            </p>
          </div>
        </CardContent>
        <CardFooter className="p-6 pt-0">
          <Button 
            className="w-full gap-2 bg-secondary hover:bg-secondary/90"
            onClick={(e) => {
              e.stopPropagation();
              setShowModal(true);
            }}
          >
            <ShoppingCart className="h-4 w-4" />
            Buy Now
          </Button>
        </CardFooter>
      </Card>

      <PurchaseDetailsModal 
        device={device}
        open={showModal}
        onOpenChange={setShowModal}
      />
    </>
  );
}
