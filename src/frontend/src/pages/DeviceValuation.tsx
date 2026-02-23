import { useState } from 'react';
import { useParams, useNavigate } from '@tanstack/react-router';
import { useCalculatePriceQuote, useCreateSaleRequest } from '../hooks/useQueries';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import ValuationForm from '../components/ValuationForm';
import PriceQuoteDisplay from '../components/PriceQuoteDisplay';
import type { DeviceCondition } from '../backend';
import { Card, CardContent } from '../components/ui/card';
import { Alert, AlertDescription } from '../components/ui/alert';
import { AlertCircle, Info } from 'lucide-react';

export default function DeviceValuation() {
  const { deviceId } = useParams({ from: '/valuation/$deviceId' });
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const [priceQuote, setPriceQuote] = useState<number | null>(null);
  const [deviceCondition, setDeviceCondition] = useState<DeviceCondition | null>(null);

  const calculateMutation = useCalculatePriceQuote();
  const createSaleMutation = useCreateSaleRequest();

  const isAuthenticated = identity && !identity.getPrincipal().isAnonymous();

  const handleCalculateQuote = async (condition: DeviceCondition) => {
    try {
      const quote = await calculateMutation.mutateAsync({
        deviceId: BigInt(deviceId),
        condition,
      });
      setPriceQuote(quote);
      setDeviceCondition(condition);
    } catch (error) {
      console.error('Error calculating quote:', error);
    }
  };

  const handleAcceptQuote = async () => {
    if (!isAuthenticated) {
      alert('Please login to continue');
      return;
    }

    if (!priceQuote || !deviceCondition) return;

    try {
      await createSaleMutation.mutateAsync({
        deviceId: BigInt(deviceId),
        condition: deviceCondition,
        priceQuote,
      });
      navigate({ to: '/schedule-pickup/$deviceId', params: { deviceId } });
    } catch (error: any) {
      console.error('Error creating sale request:', error);
      alert(error.message || 'Failed to create sale request. This feature is coming soon!');
    }
  };

  return (
    <div className="container py-12 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold font-display mb-4">Device Valuation</h1>
        <p className="text-muted-foreground text-lg">
          Answer a few questions about your device to get an instant price quote.
        </p>
      </div>

      <Alert className="mb-6 border-info bg-info/10">
        <Info className="h-4 w-4 text-info" />
        <AlertDescription className="text-info-foreground">
          The device buyback feature is currently in development. You can calculate quotes, but sale requests and pickup scheduling will be available soon!
        </AlertDescription>
      </Alert>

      {!isAuthenticated && (
        <Alert className="mb-6 border-warning bg-warning/10">
          <AlertCircle className="h-4 w-4 text-warning" />
          <AlertDescription className="text-warning-foreground">
            You'll need to login to accept the quote and schedule a pickup.
          </AlertDescription>
        </Alert>
      )}

      <Card>
        <CardContent className="p-8">
          {!priceQuote ? (
            <ValuationForm
              onSubmit={handleCalculateQuote}
              isLoading={calculateMutation.isPending}
            />
          ) : (
            <PriceQuoteDisplay
              priceQuote={priceQuote}
              deviceCondition={deviceCondition!}
              onAccept={handleAcceptQuote}
              onRecalculate={() => {
                setPriceQuote(null);
                setDeviceCondition(null);
              }}
              isLoading={createSaleMutation.isPending}
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
