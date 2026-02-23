import { RefurbishmentGrade } from '../backend';
import { Button } from './ui/button';
import { Award, ThumbsUp, CheckCircle } from 'lucide-react';

interface GradeFilterProps {
  selectedGrade: RefurbishmentGrade | 'all';
  onGradeChange: (grade: RefurbishmentGrade | 'all') => void;
}

const grades = [
  {
    value: 'all' as const,
    label: 'All Grades',
    icon: CheckCircle,
  },
  {
    value: RefurbishmentGrade.likeNew,
    label: 'Like New',
    icon: Award,
  },
  {
    value: RefurbishmentGrade.good,
    label: 'Good',
    icon: ThumbsUp,
  },
  {
    value: RefurbishmentGrade.fair,
    label: 'Fair',
    icon: CheckCircle,
  },
];

export default function GradeFilter({ selectedGrade, onGradeChange }: GradeFilterProps) {
  return (
    <div className="mb-8">
      <h3 className="text-sm font-semibold text-muted-foreground mb-3">Filter by Condition</h3>
      <div className="flex flex-wrap gap-3">
        {grades.map((grade) => {
          const Icon = grade.icon;
          const isSelected = selectedGrade === grade.value;

          return (
            <Button
              key={grade.value}
              variant={isSelected ? 'default' : 'outline'}
              size="lg"
              onClick={() => onGradeChange(grade.value)}
              className="gap-2"
            >
              <Icon className="h-5 w-5" />
              {grade.label}
            </Button>
          );
        })}
      </div>
    </div>
  );
}
