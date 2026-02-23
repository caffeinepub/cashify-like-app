import { Link } from '@tanstack/react-router';
import { Card, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { ArrowRight } from 'lucide-react';
import type { Device } from '../backend';
import { useBrands } from '../hooks/useQueries';

interface DeviceCardProps {
  device: Device;
}

export default function DeviceCard({ device }: DeviceCardProps) {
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

  const brandName = brands?.find(b => b.id === device.brandId)?.name || 'Unknown Brand';
  const imageUrl = device.imageUrl || getCategoryIcon(device.category);

  return (
    <Card className="group hover:shadow-card transition-all hover:-translate-y-1 border-2 hover:border-primary">
      <CardContent className="p-6">
        <div className="aspect-square rounded-lg bg-muted/50 mb-4 flex items-center justify-center overflow-hidden">
          <img
            src={imageUrl}
            alt={device.name}
            className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform"
          />
        </div>
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground font-medium">{brandName}</p>
          <h3 className="font-semibold text-lg line-clamp-2 group-hover:text-primary transition-colors">
            {device.name}
          </h3>
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Link to="/valuation/$deviceId" params={{ deviceId: device.id.toString() }} className="w-full">
          <Button className="w-full gap-2 group-hover:gap-3 transition-all">
            Get Quote
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
