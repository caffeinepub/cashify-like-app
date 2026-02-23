import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useSchedulePickup } from '../hooks/useQueries';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import { cn } from '../lib/utils';

interface PickupFormProps {
  deviceId: string;
}

export default function PickupForm({ deviceId }: PickupFormProps) {
  const navigate = useNavigate();
  const [date, setDate] = useState<Date>();
  const [timeSlot, setTimeSlot] = useState('');
  const [address, setAddress] = useState('');

  const scheduleMutation = useSchedulePickup();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!date || !timeSlot || !address) {
      alert('Please fill in all fields');
      return;
    }

    try {
      await scheduleMutation.mutateAsync({
        deviceId: BigInt(deviceId),
        date: format(date, 'yyyy-MM-dd'),
        timeSlot,
        address,
      });
      navigate({ to: '/pickup-confirmed' });
    } catch (error) {
      console.error('Error scheduling pickup:', error);
      alert('Failed to schedule pickup. Please try again.');
    }
  };

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="date">Pickup Date</Label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              id="date"
              variant="outline"
              className={cn(
                'w-full justify-start text-left font-normal',
                !date && 'text-muted-foreground'
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {date ? format(date, 'PPP') : <span>Pick a date</span>}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              disabled={(date) => date < tomorrow}
              initialFocus
            />
          </PopoverContent>
        </Popover>
        <p className="text-sm text-muted-foreground">Select a date from tomorrow onwards</p>
      </div>

      <div className="space-y-2">
        <Label>Time Slot</Label>
        <RadioGroup value={timeSlot} onValueChange={setTimeSlot}>
          <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-muted/50 cursor-pointer">
            <RadioGroupItem value="Morning: 9AM-12PM" id="morning" />
            <Label htmlFor="morning" className="flex-1 cursor-pointer">
              <div className="font-medium">Morning</div>
              <div className="text-sm text-muted-foreground">9:00 AM - 12:00 PM</div>
            </Label>
          </div>
          <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-muted/50 cursor-pointer">
            <RadioGroupItem value="Afternoon: 12PM-4PM" id="afternoon" />
            <Label htmlFor="afternoon" className="flex-1 cursor-pointer">
              <div className="font-medium">Afternoon</div>
              <div className="text-sm text-muted-foreground">12:00 PM - 4:00 PM</div>
            </Label>
          </div>
          <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-muted/50 cursor-pointer">
            <RadioGroupItem value="Evening: 4PM-7PM" id="evening" />
            <Label htmlFor="evening" className="flex-1 cursor-pointer">
              <div className="font-medium">Evening</div>
              <div className="text-sm text-muted-foreground">4:00 PM - 7:00 PM</div>
            </Label>
          </div>
        </RadioGroup>
      </div>

      <div className="space-y-2">
        <Label htmlFor="address">Pickup Address</Label>
        <Textarea
          id="address"
          placeholder="Enter your complete address including street, city, and postal code"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          rows={4}
        />
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={scheduleMutation.isPending}>
        {scheduleMutation.isPending ? 'Scheduling...' : 'Confirm Pickup'}
      </Button>
    </form>
  );
}

