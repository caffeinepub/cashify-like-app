import { useState } from 'react';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Input } from './ui/input';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Progress } from './ui/progress';
import type { DeviceCondition } from '../backend';
import { ChevronRight, ChevronLeft } from 'lucide-react';

interface ValuationFormProps {
  onSubmit: (condition: DeviceCondition) => void;
  isLoading: boolean;
}

export default function ValuationForm({ onSubmit, isLoading }: ValuationFormProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    screenCondition: '',
    bodyCondition: '',
    functionalIssues: '',
    age: '',
    accessoriesIncluded: '',
  });

  const totalSteps = 5;
  const progress = (step / totalSteps) * 100;

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    const condition: DeviceCondition = {
      screenCondition: formData.screenCondition,
      bodyCondition: formData.bodyCondition,
      functionalIssues: formData.functionalIssues === 'yes',
      age: BigInt(formData.age || 0),
      accessoriesIncluded: formData.accessoriesIncluded === 'yes',
    };
    onSubmit(condition);
  };

  const isStepValid = () => {
    switch (step) {
      case 1:
        return formData.screenCondition !== '';
      case 2:
        return formData.bodyCondition !== '';
      case 3:
        return formData.functionalIssues !== '';
      case 4:
        return formData.age !== '' && parseInt(formData.age) >= 0;
      case 5:
        return formData.accessoriesIncluded !== '';
      default:
        return false;
    }
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <div className="flex justify-between text-sm text-muted-foreground mb-2">
          <span>Step {step} of {totalSteps}</span>
          <span>{Math.round(progress)}% Complete</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <div className="min-h-[300px]">
        {step === 1 && (
          <div className="space-y-4 animate-slide-up">
            <div>
              <h3 className="text-xl font-semibold mb-2">Screen Condition</h3>
              <p className="text-muted-foreground mb-4">How is the screen of your device?</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="screenCondition">Select Condition</Label>
              <Select
                value={formData.screenCondition}
                onValueChange={(value) => setFormData({ ...formData, screenCondition: value })}
              >
                <SelectTrigger id="screenCondition">
                  <SelectValue placeholder="Choose screen condition" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="like new">Like New - No scratches or marks</SelectItem>
                  <SelectItem value="good">Good - Minor scratches, fully functional</SelectItem>
                  <SelectItem value="average">Average - Visible scratches, works fine</SelectItem>
                  <SelectItem value="poor">Poor - Cracks or significant damage</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4 animate-slide-up">
            <div>
              <h3 className="text-xl font-semibold mb-2">Body Condition</h3>
              <p className="text-muted-foreground mb-4">What's the condition of the device body/frame?</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="bodyCondition">Select Condition</Label>
              <Select
                value={formData.bodyCondition}
                onValueChange={(value) => setFormData({ ...formData, bodyCondition: value })}
              >
                <SelectTrigger id="bodyCondition">
                  <SelectValue placeholder="Choose body condition" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="like new">Like New - No dents or scratches</SelectItem>
                  <SelectItem value="good">Good - Minor wear, no dents</SelectItem>
                  <SelectItem value="average">Average - Visible wear and tear</SelectItem>
                  <SelectItem value="poor">Poor - Dents or significant damage</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4 animate-slide-up">
            <div>
              <h3 className="text-xl font-semibold mb-2">Functional Issues</h3>
              <p className="text-muted-foreground mb-4">
                Does your device have any functional problems? (e.g., battery, buttons, camera)
              </p>
            </div>
            <RadioGroup
              value={formData.functionalIssues}
              onValueChange={(value) => setFormData({ ...formData, functionalIssues: value })}
            >
              <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-muted/50 cursor-pointer">
                <RadioGroupItem value="no" id="no-issues" />
                <Label htmlFor="no-issues" className="flex-1 cursor-pointer">
                  No, everything works perfectly
                </Label>
              </div>
              <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-muted/50 cursor-pointer">
                <RadioGroupItem value="yes" id="yes-issues" />
                <Label htmlFor="yes-issues" className="flex-1 cursor-pointer">
                  Yes, there are some functional issues
                </Label>
              </div>
            </RadioGroup>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4 animate-slide-up">
            <div>
              <h3 className="text-xl font-semibold mb-2">Device Age</h3>
              <p className="text-muted-foreground mb-4">How old is your device?</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="age">Age in Months</Label>
              <Input
                id="age"
                type="number"
                min="0"
                placeholder="e.g., 12"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
              />
              <p className="text-sm text-muted-foreground">
                Enter 0 if less than a month old, or the approximate number of months
              </p>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-4 animate-slide-up">
            <div>
              <h3 className="text-xl font-semibold mb-2">Accessories</h3>
              <p className="text-muted-foreground mb-4">
                Do you have the original box, charger, and other accessories?
              </p>
            </div>
            <RadioGroup
              value={formData.accessoriesIncluded}
              onValueChange={(value) => setFormData({ ...formData, accessoriesIncluded: value })}
            >
              <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-muted/50 cursor-pointer">
                <RadioGroupItem value="yes" id="yes-accessories" />
                <Label htmlFor="yes-accessories" className="flex-1 cursor-pointer">
                  Yes, I have all original accessories
                </Label>
              </div>
              <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-muted/50 cursor-pointer">
                <RadioGroupItem value="no" id="no-accessories" />
                <Label htmlFor="no-accessories" className="flex-1 cursor-pointer">
                  No, accessories are missing
                </Label>
              </div>
            </RadioGroup>
          </div>
        )}
      </div>

      <div className="flex justify-between pt-6 border-t">
        <Button
          variant="outline"
          onClick={handleBack}
          disabled={step === 1}
          className="gap-2"
        >
          <ChevronLeft className="h-4 w-4" />
          Back
        </Button>

        {step < totalSteps ? (
          <Button onClick={handleNext} disabled={!isStepValid()} className="gap-2">
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        ) : (
          <Button onClick={handleSubmit} disabled={!isStepValid() || isLoading}>
            {isLoading ? 'Calculating...' : 'Get Quote'}
          </Button>
        )}
      </div>
    </div>
  );
}

