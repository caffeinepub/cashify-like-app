import { useParams } from '@tanstack/react-router';
import { Card, CardContent } from '../components/ui/card';
import PickupForm from '../components/PickupForm';
import { CheckCircle } from 'lucide-react';

export default function PickupScheduling() {
  const { deviceId } = useParams({ from: '/schedule-pickup/$deviceId' });

  return (
    <div className="container py-12 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold font-display mb-4">Schedule Pickup</h1>
        <p className="text-muted-foreground text-lg">
          Choose a convenient date and time for us to collect your device.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-8">
              <PickupForm deviceId={deviceId} />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-6">
              <img
                src="/assets/generated/pickup-truck.dim_400x300.png"
                alt="Pickup Service"
                className="w-full h-auto rounded-lg mb-4"
              />
              <h3 className="font-semibold mb-2">Free Pickup Service</h3>
              <p className="text-sm text-muted-foreground">
                Our team will arrive at your location during the selected time slot to collect your device safely.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">What to Expect</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-success shrink-0 mt-0.5" />
                  <span>Our agent will verify your device condition</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-success shrink-0 mt-0.5" />
                  <span>You'll receive a confirmation receipt</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-success shrink-0 mt-0.5" />
                  <span>Payment will be processed within 24-48 hours</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

