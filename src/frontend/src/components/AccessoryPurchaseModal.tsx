import { useState } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useCreateAccessoryPurchase } from '../hooks/useQueries';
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
import { AlertCircle, Package, Truck, Minus, Plus } from 'lucide-react';
import type { Accessory } from '../backend';
import { toast } from 'sonner';

interface AccessoryPurchaseModalProps {
  accessory: Accessory;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function AccessoryPurchaseModal({ accessory, open, onOpenChange }: AccessoryPurchaseModalProps) {
  const { identity } = useInternetIdentity();
  const isAuthenticated = identity && !identity.getPrincipal().isAnonymous();
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [quantity, setQuantity] = useState(1);
  
  const createPurchase = useCreateAccessoryPurchase();

  const getCategoryColor = (category: string) => {
    const colorMap: Record<string, string> = {
      Chargers: 'bg-warning/10 text-warning hover:bg-warning/20',
      Cases: 'bg-info/10 text-info hover:bg-info/20',
      'Screen Protectors': 'bg-success/10 text-success hover:bg-success/20',
      Earphones: 'bg-accent/20 text-accent-foreground hover:bg-accent/30',
      Cables: 'bg-secondary/10 text-secondary hover:bg-secondary/20',
    };
    return colorMap[category] || 'bg-muted text-muted-foreground';
  };

  const unitPrice = Number(accessory.price) / 100;
  const totalPrice = unitPrice * quantity;
  const maxQuantity = Math.min(Number(accessory.stockQuantity), 10);

  const handleQuantityChange = (delta: number) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1 && newQuantity <= maxQuantity) {
      setQuantity(newQuantity);
    }
  };

  const handlePurchase = async () => {
    if (!deliveryAddress.trim()) {
      toast.error('Please enter a delivery address');
      return;
    }

    if (!isAuthenticated) {
      toast.error('Please login to complete your purchase');
      return;
    }

    try {
      await createPurchase.mutateAsync({
        accessoryId: accessory.accessoryId,
        quantity: BigInt(quantity),
        deliveryAddress: deliveryAddress.trim(),
      });
      
      toast.success('Accessory purchase submitted successfully!');
      setDeliveryAddress('');
      setQuantity(1);
      onOpenChange(false);
    } catch (error) {
      console.error('Purchase error:', error);
      toast.error('Failed to submit purchase. Please try again.');
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-display">Purchase Accessory</DialogTitle>
          <DialogDescription>
            Review accessory details and complete your purchase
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
                src={accessory.imageUrl || '/assets/generated/charger.dim_300x300.png'}
                alt={accessory.name}
                className="w-full rounded-lg bg-muted/50 p-4"
              />
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-2xl font-bold font-display">{accessory.name}</h3>
                <p className="text-muted-foreground mt-2">{accessory.description}</p>
              </div>

              <Badge variant="secondary" className={getCategoryColor(accessory.category)}>
                {accessory.category}
              </Badge>

              <div className="space-y-2">
                {accessory.compatibleDeviceCategories.length > 0 && (
                  <div className="flex items-center gap-2 text-sm">
                    <Package className="h-4 w-4 text-info" />
                    <span>Compatible: {accessory.compatibleDeviceCategories.join(', ')}</span>
                  </div>
                )}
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
              <Label htmlFor="quantity">Quantity</Label>
              <div className="flex items-center gap-3 mt-2">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1 || !isAuthenticated}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="text-lg font-semibold w-12 text-center">{quantity}</span>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => handleQuantityChange(1)}
                  disabled={quantity >= maxQuantity || !isAuthenticated}
                >
                  <Plus className="h-4 w-4" />
                </Button>
                <span className="text-sm text-muted-foreground">
                  (Max: {maxQuantity})
                </span>
              </div>
            </div>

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
                <span className="text-muted-foreground">Unit Price</span>
                <span className="font-semibold">${unitPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Quantity</span>
                <span className="font-semibold">×{quantity}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-semibold text-success">Free</span>
              </div>
              <Separator />
              <div className="flex justify-between items-center text-lg">
                <span className="font-bold">Total</span>
                <span className="font-bold text-secondary">${totalPrice.toFixed(2)}</span>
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
