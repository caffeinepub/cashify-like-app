import { useUserAccessoryPurchases } from '../hooks/useQueries';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Alert, AlertDescription } from './ui/alert';
import { AlertCircle } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function AccessoryPurchaseHistory() {
  const { data: purchases, isLoading } = useUserAccessoryPurchases();

  if (isLoading) {
    return <p className="text-center text-muted-foreground py-8">Loading accessory purchases...</p>;
  }

  if (!purchases || purchases.length === 0) {
    return (
      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          No accessory purchases yet. Browse our accessories to make your first purchase!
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
            <TableHead>Purchase ID</TableHead>
            <TableHead>Accessory ID</TableHead>
            <TableHead>Quantity</TableHead>
            <TableHead>Total Price</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Purchase Date</TableHead>
            <TableHead>Delivery Address</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {purchases.map((purchase) => (
            <TableRow key={purchase.purchaseId.toString()}>
              <TableCell className="font-medium">#{purchase.purchaseId.toString()}</TableCell>
              <TableCell>#{purchase.accessoryId.toString()}</TableCell>
              <TableCell className="font-semibold">×{purchase.quantity.toString()}</TableCell>
              <TableCell className="font-semibold text-secondary">
                ${(Number(purchase.totalPrice) / 100).toFixed(2)}
              </TableCell>
              <TableCell>
                <StatusBadge status={purchase.purchaseStatus} />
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
