import { DeviceCategory } from '../backend';
import { Button } from './ui/button';
import { Smartphone, Laptop, Tablet, Watch } from 'lucide-react';

interface CategoryFilterProps {
  selectedCategory: DeviceCategory;
  onCategoryChange: (category: DeviceCategory) => void;
}

const categories = [
  {
    value: DeviceCategory.smartphones,
    label: 'Smartphones',
    icon: Smartphone,
    image: '/assets/generated/smartphone-icon.dim_256x256.png',
  },
  {
    value: DeviceCategory.laptops,
    label: 'Laptops',
    icon: Laptop,
    image: '/assets/generated/laptop-icon.dim_256x256.png',
  },
  {
    value: DeviceCategory.tablets,
    label: 'Tablets',
    icon: Tablet,
    image: '/assets/generated/tablet-icon.dim_256x256.png',
  },
  {
    value: DeviceCategory.smartwatches,
    label: 'Smartwatches',
    icon: Watch,
    image: '/assets/generated/smartwatch-icon.dim_256x256.png',
  },
];

export default function CategoryFilter({ selectedCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <div className="mb-8">
      <div className="flex flex-wrap gap-3">
        {categories.map((category) => {
          const Icon = category.icon;
          const isSelected = selectedCategory === category.value;

          return (
            <Button
              key={category.value}
              variant={isSelected ? 'default' : 'outline'}
              size="lg"
              onClick={() => onCategoryChange(category.value)}
              className="gap-2"
            >
              <Icon className="h-5 w-5" />
              {category.label}
            </Button>
          );
        })}
      </div>
    </div>
  );
}

