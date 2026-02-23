import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetUserSales } from '../hooks/useQueries';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Package, AlertCircle, Info } from 'lucide-react';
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
                Please login to track your device sales.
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
          Monitor the status of your device sale requests.
        </p>
      </div>

      <Alert className="mb-6 border-info bg-info/10">
        <Info className="h-4 w-4 text-info" />
        <AlertDescription className="text-info-foreground">
          The device buyback and sale tracking features are currently in development and will be available soon!
        </AlertDescription>
      </Alert>

      {isLoading ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Loading your sales...</p>
        </div>
      ) : !sales || sales.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center space-y-6">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted">
              <Package className="h-8 w-8 text-muted-foreground" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold font-display">No Sales Yet</h2>
              <p className="text-muted-foreground">
                The device buyback feature is coming soon. Start by browsing our device catalog!
              </p>
            </div>
            <Link to="/catalog">
              <Button size="lg">Browse Devices</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sales.map((sale) => (
            <SaleRequestCard key={sale.deviceId.toString()} sale={sale} />
          ))}
        </div>
      )}
    </div>
  );
}
