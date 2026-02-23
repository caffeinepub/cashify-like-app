import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { CheckCircle, DollarSign, RefreshCw } from 'lucide-react';
import type { DeviceCondition } from '../backend';

interface PriceQuoteDisplayProps {
  priceQuote: number;
  deviceCondition: DeviceCondition;
  onAccept: () => void;
  onRecalculate: () => void;
  isLoading: boolean;
}

export default function PriceQuoteDisplay({
  priceQuote,
  deviceCondition,
  onAccept,
  onRecalculate,
  isLoading,
}: PriceQuoteDisplayProps) {
  return (
    <div className="space-y-6 animate-slide-up">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-success/10 mb-2">
          <CheckCircle className="h-8 w-8 text-success" />
        </div>
        <h2 className="text-3xl font-bold font-display">Your Quote is Ready!</h2>
        <div className="flex items-center justify-center gap-2">
          <DollarSign className="h-8 w-8 text-primary" />
          <span className="text-5xl font-bold text-primary">{priceQuote.toFixed(2)}</span>
        </div>
        <p className="text-muted-foreground">
          This is an estimated quote based on the information you provided.
        </p>
      </div>

      <Card className="bg-muted/50">
        <CardContent className="p-6">
          <h3 className="font-semibold mb-4">Condition Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Screen Condition</p>
              <Badge variant="secondary" className="capitalize">
                {deviceCondition.screenCondition}
              </Badge>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Body Condition</p>
              <Badge variant="secondary" className="capitalize">
                {deviceCondition.bodyCondition}
              </Badge>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Functional Issues</p>
              <Badge variant={deviceCondition.functionalIssues ? 'destructive' : 'secondary'}>
                {deviceCondition.functionalIssues ? 'Yes' : 'No'}
              </Badge>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Device Age</p>
              <Badge variant="secondary">{deviceCondition.age.toString()} months</Badge>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Accessories Included</p>
              <Badge variant={deviceCondition.accessoriesIncluded ? 'secondary' : 'outline'}>
                {deviceCondition.accessoriesIncluded ? 'Yes' : 'No'}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col sm:flex-row gap-4">
        <Button onClick={onAccept} disabled={isLoading} size="lg" className="flex-1">
          {isLoading ? 'Processing...' : 'Accept Quote & Schedule Pickup'}
        </Button>
        <Button onClick={onRecalculate} variant="outline" size="lg" className="gap-2">
          <RefreshCw className="h-4 w-4" />
          Recalculate
        </Button>
      </div>
    </div>
  );
}

