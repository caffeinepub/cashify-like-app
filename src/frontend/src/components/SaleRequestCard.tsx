import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import StatusBadge from './StatusBadge';
import { Calendar, MapPin, DollarSign } from 'lucide-react';
import type { SaleRequest } from '../hooks/useQueries';

interface SaleRequestCardProps {
  sale: SaleRequest;
}

export default function SaleRequestCard({ sale }: SaleRequestCardProps) {
  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1000000);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <Card className="hover:shadow-card transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg">Device #{sale.deviceId.toString()}</CardTitle>
          <StatusBadge status={sale.status} />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2 text-sm">
          <DollarSign className="h-4 w-4 text-muted-foreground" />
          <span className="font-semibold text-primary text-lg">
            ${sale.priceQuote.toFixed(2)}
          </span>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>Requested: {formatDate(sale.timestamp)}</span>
        </div>

        {sale.pickupSchedule && (
          <div className="pt-4 border-t space-y-2">
            <p className="text-sm font-semibold">Pickup Details</p>
            <div className="flex items-start gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4 mt-0.5 shrink-0" />
              <div>
                <p>{sale.pickupSchedule.date}</p>
                <p>{sale.pickupSchedule.timeSlot}</p>
              </div>
            </div>
            <div className="flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
              <p className="line-clamp-2">{sale.pickupSchedule.address}</p>
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter className="text-xs text-muted-foreground">
        <div className="space-y-1">
          <p>Screen: {sale.condition.screenCondition}</p>
          <p>Body: {sale.condition.bodyCondition}</p>
        </div>
      </CardFooter>
    </Card>
  );
}
