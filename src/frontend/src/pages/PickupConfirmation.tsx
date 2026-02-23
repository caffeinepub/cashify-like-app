import { Link } from '@tanstack/react-router';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { CheckCircle, Home, Package } from 'lucide-react';

export default function PickupConfirmation() {
  return (
    <div className="container py-12 max-w-3xl">
      <Card className="border-2 border-success">
        <CardContent className="p-12 text-center space-y-6">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-success/10 mb-4">
            <CheckCircle className="h-10 w-10 text-success" />
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl font-bold font-display">Pickup Scheduled Successfully!</h1>
            <p className="text-muted-foreground text-lg">
              Your device pickup has been confirmed. We'll see you soon!
            </p>
          </div>

          <div className="bg-muted/50 rounded-lg p-6 space-y-4">
            <h3 className="font-semibold text-lg">What Happens Next?</h3>
            <div className="space-y-3 text-left">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="text-sm font-bold text-primary">1</span>
                </div>
                <div>
                  <p className="font-medium">Pickup Confirmation</p>
                  <p className="text-sm text-muted-foreground">
                    You'll receive a confirmation with pickup details
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="text-sm font-bold text-primary">2</span>
                </div>
                <div>
                  <p className="font-medium">Device Collection</p>
                  <p className="text-sm text-muted-foreground">
                    Our agent will collect your device at the scheduled time
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="text-sm font-bold text-primary">3</span>
                </div>
                <div>
                  <p className="font-medium">Device Verification</p>
                  <p className="text-sm text-muted-foreground">
                    We'll verify the device condition matches your description
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="text-sm font-bold text-primary">4</span>
                </div>
                <div>
                  <p className="font-medium">Payment Processing</p>
                  <p className="text-sm text-muted-foreground">
                    Payment will be processed within 24-48 hours
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link to="/track-sales" className="flex-1">
              <Button variant="default" size="lg" className="w-full gap-2">
                <Package className="h-4 w-4" />
                Track Your Sale
              </Button>
            </Link>
            <Link to="/" className="flex-1">
              <Button variant="outline" size="lg" className="w-full gap-2">
                <Home className="h-4 w-4" />
                Back to Home
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

