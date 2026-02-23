import { useParams } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import PickupForm from '../components/PickupForm';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Truck, Clock, MapPin, Info } from 'lucide-react';

export default function PickupScheduling() {
  const { deviceId } = useParams({ from: '/schedule-pickup/$deviceId' });
  const { identity } = useInternetIdentity();

  const isAuthenticated = identity && !identity.getPrincipal().isAnonymous();

  if (!isAuthenticated) {
    return (
      <div className="container py-12 max-w-2xl">
        <Alert>
          <Info className="h-4 w-4" />
          <AlertDescription>
            Please login to schedule a pickup for your device.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="container py-12 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold font-display mb-4">Schedule Pickup</h1>
        <p className="text-muted-foreground text-lg">
          Choose a convenient time for us to collect your device.
        </p>
      </div>

      <Alert className="mb-6 border-info bg-info/10">
        <Info className="h-4 w-4 text-info" />
        <AlertDescription className="text-info-foreground">
          The pickup scheduling feature is currently in development and will be available soon!
        </AlertDescription>
      </Alert>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Pickup Details</CardTitle>
            </CardHeader>
            <CardContent>
              <PickupForm deviceId={deviceId} />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardContent className="p-6">
              <img
                src="/assets/generated/pickup-truck.dim_400x300.png"
                alt="Pickup Service"
                className="w-full rounded-lg mb-4"
              />
              <h3 className="font-semibold text-lg mb-4">What to Expect</h3>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <Truck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Free Pickup</p>
                    <p className="text-sm text-muted-foreground">
                      We'll collect your device at no extra cost
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Flexible Timing</p>
                    <p className="text-sm text-muted-foreground">
                      Choose a time slot that works for you
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Doorstep Service</p>
                    <p className="text-sm text-muted-foreground">
                      We come to your specified address
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
