import { Check } from 'lucide-react';

interface ColorChipProps {
  color: string;
  hex: string;
  label: string;
  selected: boolean;
  onToggle: () => void;
}

export default function ColorChip({ color, hex, label, selected, onToggle }: ColorChipProps) {
  const isLight = hex === '#FFFFFF' || hex === '#FAFAFA';
  
  return (
    <button
      data-testid={`color-chip-${color}`}
      onClick={onToggle}
      className={`relative flex flex-col items-center gap-0.5 group flex-shrink-0`}
      aria-label={`Select ${label} color`}
    >
      <div 
        className={`h-10 w-10 rounded-full transition-all ${
          selected ? 'ring-2 ring-primary ring-offset-2 ring-offset-background' : ''
        } ${isLight ? 'border border-border' : ''}`}
        style={{ backgroundColor: hex }}
      >
        {selected && (
          <div className="absolute inset-0 flex items-center justify-center">
            <Check className={`h-4 w-4 ${isLight ? 'text-foreground' : 'text-white'}`} />
          </div>
        )}
      </div>
      <span className="text-[10px] text-muted-foreground">{label}</span>
    </button>
  );
}
