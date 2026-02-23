import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetUserSales } from '../hooks/useQueries';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Loader2, AlertCircle, Package } from 'lucide-react';
import SaleRequestCard from '../components/SaleRequestCard';
import { Link } from '@tanstack/react-router';

export default function SaleTracking() {
  const { identity, login } = useInternetIdentity();
  const isAuthenticated = identity && !identity.getPrincipal().isAnonymous();
  const principal = isAuthenticated ? identity.getPrincipal() : undefined;

  const { data: sales, isLoading } = useGetUserSales(principal);

  if (!isAuthenticated) {
    return (
      <div className="container py-12 max-w-2xl">
        <Card>
          <CardContent className="p-12 text-center space-y-6">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted">
              <Package className="h-8 w-8 text-muted-foreground" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold font-display">Login Required</h2>
              <p className="text-muted-foreground">
                Please login to track your device sales and view order status.
              </p>
            </div>
            <Button onClick={login} size="lg">
              Login with Internet Identity
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container py-12 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold font-display mb-4">Track Your Sales</h1>
        <p className="text-muted-foreground text-lg">
          Monitor the status of your device sales and pickup schedules.
        </p>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : sales && sales.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sales.map((sale, index) => (
            <SaleRequestCard key={index} sale={sale} />
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="p-12 text-center space-y-6">
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                You haven't sold any devices yet. Start by getting a quote for your device!
              </AlertDescription>
            </Alert>
            <Link to="/catalog">
              <Button size="lg">Browse Devices</Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

