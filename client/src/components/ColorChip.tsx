import { Check } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import type { TranslationKey } from '@/lib/i18n';

interface ColorChipProps {
  color: string;
  hex: string;
  label: string;
  selected: boolean;
  onToggle: () => void;
}

export default function ColorChip({ color, hex, selected, onToggle }: ColorChipProps) {
  const { t } = useLanguage();
  const isLight = hex === '#FFFFFF' || hex === '#FAFAFA';
  const translatedColor = t(color as TranslationKey);
  
  return (
    <button
      data-testid={`color-chip-${color}`}
      onClick={onToggle}
      className={`relative flex flex-col items-center gap-1 group flex-shrink-0`}
      aria-label={translatedColor}
    >
      <div 
        className={`h-14 w-14 rounded-full transition-all ${
          selected ? 'ring-2 ring-primary ring-offset-2 ring-offset-background' : ''
        } ${isLight ? 'border border-border' : ''}`}
        style={{ backgroundColor: hex }}
      >
        {selected && (
          <div className="absolute inset-0 flex items-center justify-center">
            <Check className={`h-5 w-5 ${isLight ? 'text-foreground' : 'text-white'}`} />
          </div>
        )}
      </div>
      <span className="text-xs text-muted-foreground">{t(color as TranslationKey)}</span>
    </button>
  );
}
