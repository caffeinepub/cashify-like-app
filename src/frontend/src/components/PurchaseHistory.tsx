import { useUserPurchases } from '../hooks/useQueries';
import { Alert, AlertDescription } from './ui/alert';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import StatusBadge from './StatusBadge';
import { Info } from 'lucide-react';

export default function PurchaseHistory() {
  const { data: purchases, isLoading } = useUserPurchases();

  if (isLoading) {
    return <p className="text-center text-muted-foreground py-8">Loading purchase history...</p>;
  }

  if (!purchases || purchases.length === 0) {
    return (
      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>
          No purchases yet. The purchase history feature is being enhanced and will show your device purchases soon!
        </AlertDescription>
      </Alert>
    );
  }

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
          {purchases.map((purchase: any) => (
            <TableRow key={purchase.deviceId?.toString()}>
              <TableCell className="font-mono text-sm">
                #{purchase.deviceId?.toString().slice(0, 8)}
              </TableCell>
              <TableCell className="font-semibold text-secondary">
                ${purchase.purchasePrice?.toFixed(2)}
              </TableCell>
              <TableCell>
                <StatusBadge status={purchase.status} />
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">
                {new Date(Number(purchase.purchaseDate) / 1000000).toLocaleDateString()}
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
