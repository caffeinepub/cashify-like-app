import { Badge } from './ui/badge';
import { AccessoryPurchaseStatus } from '../backend';
import { SaleStatus } from '../hooks/useQueries';

interface StatusBadgeProps {
  status: SaleStatus | AccessoryPurchaseStatus | string;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const getStatusConfig = (status: SaleStatus | AccessoryPurchaseStatus | string) => {
    // Sale statuses
    if (status === SaleStatus.quotePending) {
      return {
        label: 'Quote Pending',
        variant: 'secondary' as const,
        className: 'bg-warning/10 text-warning hover:bg-warning/20',
      };
    }
    if (status === SaleStatus.pickupScheduled) {
      return {
        label: 'Pickup Scheduled',
        variant: 'secondary' as const,
        className: 'bg-info/10 text-info hover:bg-info/20',
      };
    }
    if (status === SaleStatus.deviceReceived) {
      return {
        label: 'Device Collected',
        variant: 'secondary' as const,
        className: 'bg-accent/20 text-accent-foreground hover:bg-accent/30',
      };
    }
    if (status === SaleStatus.paymentProcessed) {
      return {
        label: 'Payment Completed',
        variant: 'secondary' as const,
        className: 'bg-success/10 text-success hover:bg-success/20',
      };
    }

    // Accessory purchase statuses
    if (status === AccessoryPurchaseStatus.pending) {
      return {
        label: 'Pending',
        variant: 'secondary' as const,
        className: 'bg-warning/10 text-warning hover:bg-warning/20',
      };
    }
    if (status === AccessoryPurchaseStatus.confirmed) {
      return {
        label: 'Confirmed',
        variant: 'secondary' as const,
        className: 'bg-info/10 text-info hover:bg-info/20',
      };
    }
    if (status === AccessoryPurchaseStatus.shipped) {
      return {
        label: 'Shipped',
        variant: 'secondary' as const,
        className: 'bg-accent/20 text-accent-foreground hover:bg-accent/30',
      };
    }
    if (status === AccessoryPurchaseStatus.delivered) {
      return {
        label: 'Delivered',
        variant: 'secondary' as const,
        className: 'bg-success/10 text-success hover:bg-success/20',
      };
    }

    // Device purchase statuses (string-based since PurchaseStatus enum is not exported)
    if (status === 'pending') {
      return {
        label: 'Pending',
        variant: 'secondary' as const,
        className: 'bg-warning/10 text-warning hover:bg-warning/20',
      };
    }
    if (status === 'confirmed') {
      return {
        label: 'Confirmed',
        variant: 'secondary' as const,
        className: 'bg-info/10 text-info hover:bg-info/20',
      };
    }
    if (status === 'shipped') {
      return {
        label: 'Shipped',
        variant: 'secondary' as const,
        className: 'bg-accent/20 text-accent-foreground hover:bg-accent/30',
      };
    }
    if (status === 'delivered') {
      return {
        label: 'Delivered',
        variant: 'secondary' as const,
        className: 'bg-success/10 text-success hover:bg-success/20',
      };
    }

    // Repair statuses (string-based)
    if (status === 'scheduled') {
      return {
        label: 'Scheduled',
        variant: 'secondary' as const,
        className: 'bg-info/10 text-info hover:bg-info/20',
      };
    }
    if (status === 'inProgress' || status === 'in-progress') {
      return {
        label: 'In Progress',
        variant: 'secondary' as const,
        className: 'bg-accent/20 text-accent-foreground hover:bg-accent/30',
      };
    }
    if (status === 'completed') {
      return {
        label: 'Completed',
        variant: 'secondary' as const,
        className: 'bg-success/10 text-success hover:bg-success/20',
      };
    }
    if (status === 'cancelled') {
      return {
        label: 'Cancelled',
        variant: 'secondary' as const,
        className: 'bg-muted text-muted-foreground hover:bg-muted/80',
      };
    }

    return {
      label: 'Unknown',
      variant: 'outline' as const,
      className: '',
    };
  };

  const config = getStatusConfig(status);

  return (
    <Badge variant={config.variant} className={config.className}>
      {config.label}
    </Badge>
  );
}
