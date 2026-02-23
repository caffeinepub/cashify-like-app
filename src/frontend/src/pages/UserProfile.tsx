import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetUserSales, useGetCallerUserProfile } from '../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { User, Package, AlertCircle } from 'lucide-react';
import TransactionHistory from '../components/TransactionHistory';
import PurchaseHistory from '../components/PurchaseHistory';
import RepairHistory from '../components/RepairHistory';
import AccessoryPurchaseHistory from '../components/AccessoryPurchaseHistory';
import { Link } from '@tanstack/react-router';

export default function UserProfile() {
  const { identity, login } = useInternetIdentity();
  const isAuthenticated = identity && !identity.getPrincipal().isAnonymous();
  const principal = isAuthenticated ? identity.getPrincipal() : undefined;

  const { data: sales, isLoading: salesLoading } = useGetUserSales(principal);
  const { data: userProfile, isLoading: profileLoading } = useGetCallerUserProfile();

  if (!isAuthenticated) {
    return (
      <div className="container py-12 max-w-2xl">
        <Card>
          <CardContent className="p-12 text-center space-y-6">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted">
              <User className="h-8 w-8 text-muted-foreground" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold font-display">Login Required</h2>
              <p className="text-muted-foreground">
                Please login to view your profile and transaction history.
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
        <h1 className="text-4xl font-bold font-display mb-4">My Profile</h1>
        <p className="text-muted-foreground text-lg">
          View your account details and transaction history.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Account Info
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {userProfile ? (
                <>
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Name</p>
                    <p className="font-medium">{userProfile.name}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="text-sm">{userProfile.email}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="text-sm">{userProfile.phone}</p>
                  </div>
                </>
              ) : (
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Principal ID</p>
                  <p className="text-xs font-mono bg-muted p-2 rounded break-all">
                    {principal?.toString()}
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Total Sales
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary">
              {salesLoading ? '...' : sales?.length || 0}
            </p>
            <p className="text-sm text-muted-foreground mt-1">Devices sold</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Link to="/catalog" className="block">
              <Button variant="outline" className="w-full justify-start">
                Sell a Device
              </Button>
            </Link>
            <Link to="/buy" className="block">
              <Button variant="outline" className="w-full justify-start">
                Buy Refurbished
              </Button>
            </Link>
            <Link to="/repair-booking" className="block">
              <Button variant="outline" className="w-full justify-start">
                Book Repair
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="sales" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="sales">Sale History</TabsTrigger>
              <TabsTrigger value="purchases">Purchase History</TabsTrigger>
              <TabsTrigger value="repairs">Repair History</TabsTrigger>
              <TabsTrigger value="accessories">Accessory Purchases</TabsTrigger>
            </TabsList>
            <TabsContent value="sales" className="mt-6">
              {salesLoading ? (
                <p className="text-center text-muted-foreground py-8">Loading sales...</p>
              ) : !sales || sales.length === 0 ? (
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    No sales yet. The device buyback feature is coming soon!
                  </AlertDescription>
                </Alert>
              ) : (
                <TransactionHistory sales={sales} />
              )}
            </TabsContent>
            <TabsContent value="purchases" className="mt-6">
              <PurchaseHistory />
            </TabsContent>
            <TabsContent value="repairs" className="mt-6">
              <RepairHistory />
            </TabsContent>
            <TabsContent value="accessories" className="mt-6">
              <AccessoryPurchaseHistory />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
