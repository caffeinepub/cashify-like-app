import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useCalculatePriceQuote } from '../hooks/useQueries';
import ValuationForm from '../components/ValuationForm';
import PriceQuoteDisplay from '../components/PriceQuoteDisplay';
import type { DeviceCondition } from '../backend';
import { Card, CardContent } from '../components/ui/card';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Info } from 'lucide-react';

export default function DeviceValuationStart() {
  const navigate = useNavigate();
  const [priceQuote, setPriceQuote] = useState<number | null>(null);
  const [deviceCondition, setDeviceCondition] = useState<(DeviceCondition & { brandId: bigint; modelId: bigint }) | null>(null);

  const calculateMutation = useCalculatePriceQuote();

  const handleCalculateQuote = async (condition: DeviceCondition & { brandId: bigint; modelId: bigint }) => {
    try {
      // For now, use a dummy deviceId since we're calculating based on brand/model
      // In a real scenario, you might want to create a device entry or use the model ID
      const quote = await calculateMutation.mutateAsync({
        deviceId: condition.modelId, // Using modelId as a proxy
        condition: {
          screenCondition: condition.screenCondition,
          bodyCondition: condition.bodyCondition,
          functionalIssues: condition.functionalIssues,
          age: condition.age,
          accessoriesIncluded: condition.accessoriesIncluded,
        },
      });
      setPriceQuote(quote);
      setDeviceCondition(condition);
    } catch (error) {
      console.error('Error calculating quote:', error);
    }
  };

  const handleAcceptQuote = () => {
    if (!deviceCondition) return;
    // Navigate to catalog or show message about feature coming soon
    alert('Sale request functionality is coming soon! For now, please browse our catalog to see available devices.');
    navigate({ to: '/catalog' });
  };

  const handleRecalculate = () => {
    setPriceQuote(null);
    setDeviceCondition(null);
  };

  return (
    <div className="container py-12 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold font-display mb-4">Sell Your Device</h1>
        <p className="text-muted-foreground text-lg">
          Answer a few questions about your device to get an instant price quote.
        </p>
      </div>

      <Alert className="mb-6 border-info bg-info/10">
        <Info className="h-4 w-4 text-info" />
        <AlertDescription>
          Get an instant valuation for your device. Our pricing is based on current market conditions and device condition.
        </AlertDescription>
      </Alert>

      <Card>
        <CardContent className="p-8">
          {!priceQuote ? (
            <ValuationForm onSubmit={handleCalculateQuote} isLoading={calculateMutation.isPending} />
          ) : (
            <PriceQuoteDisplay
              priceQuote={priceQuote}
              deviceCondition={deviceCondition!}
              onAccept={handleAcceptQuote}
              onRecalculate={handleRecalculate}
              isLoading={false}
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
