import { useState } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useCreatePurchase, useBrands } from '../hooks/useQueries';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { Separator } from './ui/separator';
import { AlertCircle, Package, Shield, Truck } from 'lucide-react';
import type { Device } from '../backend';
import { toast } from 'sonner';

interface PurchaseDetailsModalProps {
  device: Device;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function PurchaseDetailsModal({ device, open, onOpenChange }: PurchaseDetailsModalProps) {
  const { identity } = useInternetIdentity();
  const { data: brands } = useBrands();
  const isAuthenticated = identity && !identity.getPrincipal().isAnonymous();
  const [deliveryAddress, setDeliveryAddress] = useState('');
  
  const createPurchase = useCreatePurchase();

  const getGradeLabel = (grade: string) => {
    const gradeMap: Record<string, string> = {
      likeNew: 'Like New',
      good: 'Good',
      fair: 'Fair',
    };
    return gradeMap[grade] || grade;
  };

  const getGradeColor = (grade: string) => {
    const colorMap: Record<string, string> = {
      likeNew: 'bg-success/10 text-success hover:bg-success/20',
      good: 'bg-info/10 text-info hover:bg-info/20',
      fair: 'bg-warning/10 text-warning hover:bg-warning/20',
    };
    return colorMap[grade] || 'bg-muted text-muted-foreground';
  };

  const brandName = brands?.find(b => b.id === device.brandId)?.name || 'Unknown Brand';

  const handlePurchase = async () => {
    if (!deliveryAddress.trim()) {
      toast.error('Please enter a delivery address');
      return;
    }

    try {
      await createPurchase.mutateAsync({
        deviceId: device.id,
        purchasePrice: device.purchasePrice,
        deliveryAddress: deliveryAddress.trim(),
      });
      
      toast.success('Purchase request submitted successfully!');
      setDeliveryAddress('');
      onOpenChange(false);
    } catch (error) {
      console.error('Purchase error:', error);
      toast.error('Failed to submit purchase request. Please try again.');
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-display">Purchase Details</DialogTitle>
          <DialogDescription>
            Review device specifications and complete your purchase
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {!isAuthenticated && (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Please login to complete your purchase
              </AlertDescription>
            </Alert>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <img
                src={device.imageUrl || '/assets/generated/smartphone-icon.dim_256x256.png'}
                alt={device.name}
                className="w-full rounded-lg bg-muted/50 p-4"
              />
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-2xl font-bold font-display">{device.name}</h3>
                <p className="text-muted-foreground">{brandName}</p>
              </div>

              <Badge variant="secondary" className={getGradeColor(device.refurbishmentGrade)}>
                {getGradeLabel(device.refurbishmentGrade)}
              </Badge>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Shield className="h-4 w-4 text-success" />
                  <span>{device.warrantyInfo}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Package className="h-4 w-4 text-info" />
                  <span>Professionally refurbished</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Truck className="h-4 w-4 text-warning" />
                  <span>Free shipping included</span>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <div>
              <Label htmlFor="delivery-address">Delivery Address *</Label>
              <Textarea
                id="delivery-address"
                placeholder="Enter your complete delivery address including street, city, state, and postal code"
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                rows={4}
                className="mt-2"
                disabled={!isAuthenticated}
              />
            </div>

            <div className="bg-muted/50 rounded-lg p-4 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Device Price</span>
                <span className="font-semibold">${device.purchasePrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-semibold text-success">Free</span>
              </div>
              <Separator />
              <div className="flex justify-between items-center text-lg">
                <span className="font-bold">Total</span>
                <span className="font-bold text-secondary">${device.purchasePrice.toFixed(2)}</span>
              </div>
            </div>

            <div className="bg-info/5 border border-info/20 rounded-lg p-4 text-sm">
              <p className="font-semibold mb-2">Return Policy</p>
              <p className="text-muted-foreground">
                30-day return policy. If you're not satisfied with your purchase, you can return it within 30 days for a full refund.
              </p>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            onClick={handlePurchase}
            disabled={!isAuthenticated || !deliveryAddress.trim() || createPurchase.isPending}
            className="bg-secondary hover:bg-secondary/90"
          >
            {createPurchase.isPending ? 'Processing...' : 'Confirm Purchase'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
