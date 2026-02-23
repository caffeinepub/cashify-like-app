import { useUserPurchases } from '../hooks/useQueries';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Alert, AlertDescription } from './ui/alert';
import { AlertCircle } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function PurchaseHistory() {
  const { data: purchases, isLoading } = useUserPurchases();

  if (isLoading) {
    return <p className="text-center text-muted-foreground py-8">Loading purchases...</p>;
  }

  if (!purchases || purchases.length === 0) {
    return (
      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          No purchases yet. Browse our refurbished devices to make your first purchase!
        </AlertDescription>
      </Alert>
    );
  }

  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1000000);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Device ID</TableHead>
            <TableHead>Purchase Price</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Purchase Date</TableHead>
            <TableHead>Delivery Address</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {purchases.map((purchase: any, index: number) => (
            <TableRow key={index}>
              <TableCell className="font-medium">#{purchase.deviceId.toString()}</TableCell>
              <TableCell className="font-semibold text-secondary">
                ${purchase.purchasePrice.toFixed(2)}
              </TableCell>
              <TableCell>
                <StatusBadge status={purchase.status} />
              </TableCell>
              <TableCell className="text-muted-foreground">
                {formatDate(purchase.purchaseDate)}
              </TableCell>
              <TableCell className="text-sm max-w-xs truncate">
                {purchase.deliveryAddress}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
