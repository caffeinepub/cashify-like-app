import { useUserRepairRequests } from '../hooks/useQueries';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Alert, AlertDescription } from './ui/alert';
import { AlertCircle } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function RepairHistory() {
  const { data: repairs, isLoading } = useUserRepairRequests();

  if (isLoading) {
    return <p className="text-center text-muted-foreground py-8">Loading repair requests...</p>;
  }

  if (!repairs || repairs.length === 0) {
    return (
      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          No repair requests yet. Book a repair service to get started!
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
            <TableHead>Device</TableHead>
            <TableHead>Issue</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Request Date</TableHead>
            <TableHead>Preferred Date</TableHead>
            <TableHead>Estimated Cost</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {repairs.map((repair) => (
            <TableRow key={repair.requestId.toString()}>
              <TableCell>
                <div>
                  <p className="font-medium">{repair.deviceCategory}</p>
                  <p className="text-sm text-muted-foreground">
                    {repair.deviceBrand} {repair.deviceModel}
                  </p>
                </div>
              </TableCell>
              <TableCell className="max-w-xs">
                <p className="text-sm truncate">{repair.issueDescription}</p>
              </TableCell>
              <TableCell>
                <StatusBadge status={repair.repairStatus} />
              </TableCell>
              <TableCell className="text-muted-foreground">
                {formatDate(repair.requestDate)}
              </TableCell>
              <TableCell className="text-muted-foreground">
                <div>
                  <p className="text-sm">{repair.preferredDate}</p>
                  <p className="text-xs text-muted-foreground">{repair.preferredTimeSlot}</p>
                </div>
              </TableCell>
              <TableCell>
                {repair.estimatedCost ? (
                  <span className="font-semibold text-secondary">
                    ${Number(repair.estimatedCost).toFixed(2)}
                  </span>
                ) : (
                  <span className="text-muted-foreground text-sm">Pending</span>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
