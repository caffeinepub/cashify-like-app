import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Input } from './ui/input';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Progress } from './ui/progress';
import { DeviceCategory, type DeviceCondition } from '../backend';
import { useBrands, useModelsByBrand } from '../hooks/useQueries';
import { ChevronRight, ChevronLeft, Loader2 } from 'lucide-react';

interface ValuationFormProps {
  onSubmit: (condition: DeviceCondition & { brandId: bigint; modelId: bigint }) => void;
  isLoading: boolean;
}

export default function ValuationForm({ onSubmit, isLoading }: ValuationFormProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    category: '',
    brandId: '',
    modelId: '',
    screenCondition: '',
    bodyCondition: '',
    functionalIssues: '',
    age: '',
    accessoriesIncluded: '',
  });

  const { data: brands, isLoading: brandsLoading } = useBrands();
  const { data: models, isLoading: modelsLoading } = useModelsByBrand(
    formData.brandId ? BigInt(formData.brandId) : null
  );

  // Filter models by selected brand and category
  const filteredModels = models?.filter(model => {
    if (!formData.category) return true;
    return model.category === formData.category;
  });

  // Reset brand and model when category changes
  useEffect(() => {
    setFormData(prev => ({ ...prev, brandId: '', modelId: '' }));
  }, [formData.category]);

  // Reset model when brand changes
  useEffect(() => {
    setFormData(prev => ({ ...prev, modelId: '' }));
  }, [formData.brandId]);

  const totalSteps = 6;
  const progress = (step / totalSteps) * 100;

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    const condition: DeviceCondition & { brandId: bigint; modelId: bigint } = {
      screenCondition: formData.screenCondition,
      bodyCondition: formData.bodyCondition,
      functionalIssues: formData.functionalIssues === 'yes',
      age: BigInt(formData.age || 0),
      accessoriesIncluded: formData.accessoriesIncluded === 'yes',
      brandId: BigInt(formData.brandId),
      modelId: BigInt(formData.modelId),
    };
    onSubmit(condition);
  };

  const isStepValid = () => {
    switch (step) {
      case 1:
        return formData.category !== '' && formData.brandId !== '' && formData.modelId !== '';
      case 2:
        return formData.screenCondition !== '';
      case 3:
        return formData.bodyCondition !== '';
      case 4:
        return formData.functionalIssues !== '';
      case 5:
        return formData.age !== '' && parseInt(formData.age) >= 0;
      case 6:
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
          <div className="space-y-6 animate-slide-up">
            <div>
              <h3 className="text-xl font-semibold mb-2">Device Selection</h3>
              <p className="text-muted-foreground mb-4">Select your device category, brand, and model</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Device Category</Label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData({ ...formData, category: value })}
              >
                <SelectTrigger id="category">
                  <SelectValue placeholder="Choose device category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={DeviceCategory.smartphones}>Smartphones</SelectItem>
                  <SelectItem value={DeviceCategory.laptops}>Laptops</SelectItem>
                  <SelectItem value={DeviceCategory.tablets}>Tablets</SelectItem>
                  <SelectItem value={DeviceCategory.smartwatches}>Smartwatches</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {formData.category && (
              <div className="space-y-2">
                <Label htmlFor="brand">Brand</Label>
                <Select
                  value={formData.brandId}
                  onValueChange={(value) => setFormData({ ...formData, brandId: value })}
                  disabled={brandsLoading}
                >
                  <SelectTrigger id="brand">
                    <SelectValue placeholder={brandsLoading ? "Loading brands..." : "Choose brand"} />
                  </SelectTrigger>
                  <SelectContent>
                    {brands?.map((brand) => (
                      <SelectItem key={brand.id.toString()} value={brand.id.toString()}>
                        {brand.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {formData.brandId && (
              <div className="space-y-2">
                <Label htmlFor="model">Model</Label>
                <Select
                  value={formData.modelId}
                  onValueChange={(value) => setFormData({ ...formData, modelId: value })}
                  disabled={modelsLoading}
                >
                  <SelectTrigger id="model">
                    <SelectValue placeholder={modelsLoading ? "Loading models..." : "Choose model"} />
                  </SelectTrigger>
                  <SelectContent>
                    {filteredModels && filteredModels.length > 0 ? (
                      filteredModels.map((model) => (
                        <SelectItem key={model.id.toString()} value={model.id.toString()}>
                          {model.name}
                        </SelectItem>
                      ))
                    ) : (
                      <SelectItem value="no-models" disabled>
                        No models available for this brand
                      </SelectItem>
                    )}
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
        )}

        {step === 2 && (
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

        {step === 3 && (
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

        {step === 4 && (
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

        {step === 5 && (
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

        {step === 6 && (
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
          <Button onClick={handleSubmit} disabled={!isStepValid() || isLoading} className="gap-2">
            {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
            {isLoading ? 'Calculating...' : 'Get Quote'}
          </Button>
        )}
      </div>
    </div>
  );
}
