import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import StatusBadge from './StatusBadge';
import type { SaleRequest } from '../hooks/useQueries';

interface TransactionHistoryProps {
  sales: SaleRequest[];
}

export default function TransactionHistory({ sales }: TransactionHistoryProps) {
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
            <TableHead>Quote Amount</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Pickup Details</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sales.map((sale, index) => (
            <TableRow key={index}>
              <TableCell className="font-medium">#{sale.deviceId.toString()}</TableCell>
              <TableCell className="font-semibold text-primary">
                ${sale.priceQuote.toFixed(2)}
              </TableCell>
              <TableCell>
                <StatusBadge status={sale.status} />
              </TableCell>
              <TableCell className="text-muted-foreground">
                {formatDate(sale.timestamp)}
              </TableCell>
              <TableCell>
                {sale.pickupSchedule ? (
                  <div className="text-sm">
                    <p className="font-medium">{sale.pickupSchedule.date}</p>
                    <p className="text-muted-foreground">{sale.pickupSchedule.timeSlot}</p>
                  </div>
                ) : (
                  <span className="text-muted-foreground text-sm">Not scheduled</span>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
