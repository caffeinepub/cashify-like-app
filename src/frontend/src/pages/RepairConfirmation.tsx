import { Link } from '@tanstack/react-router';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { CheckCircle, Home, User } from 'lucide-react';

export default function RepairConfirmation() {
  return (
    <div className="container py-12 max-w-3xl">
      <Card className="border-2 border-success">
        <CardContent className="p-12 text-center space-y-6">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-success/10 mb-4">
            <CheckCircle className="h-10 w-10 text-success" />
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl font-bold font-display">Repair Booked Successfully!</h1>
            <p className="text-muted-foreground text-lg">
              Your repair request has been submitted. Our team will contact you shortly to confirm the appointment.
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
                  <p className="font-medium">Confirmation Call</p>
                  <p className="text-sm text-muted-foreground">
                    Our team will call you to confirm the appointment details
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="text-sm font-bold text-primary">2</span>
                </div>
                <div>
                  <p className="font-medium">Technician Visit</p>
                  <p className="text-sm text-muted-foreground">
                    A certified technician will visit at your preferred time
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="text-sm font-bold text-primary">3</span>
                </div>
                <div>
                  <p className="font-medium">Free Diagnosis</p>
                  <p className="text-sm text-muted-foreground">
                    Get a detailed assessment and cost estimate for the repair
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="text-sm font-bold text-primary">4</span>
                </div>
                <div>
                  <p className="font-medium">Repair & Warranty</p>
                  <p className="text-sm text-muted-foreground">
                    Professional repair with 90-day warranty included
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link to="/profile" className="flex-1">
              <Button variant="default" size="lg" className="w-full gap-2">
                <User className="h-4 w-4" />
                View Repair History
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
