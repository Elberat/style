import { Coffee, Briefcase, Dumbbell, Wine } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import type { TranslationKey } from '@/lib/i18n';

type Mood = 'casual' | 'business' | 'sport' | 'evening';

interface MoodSelectorProps {
  selected: Mood;
  onChange: (mood: Mood) => void;
}

const moods: { value: Mood; labelKey: TranslationKey; icon: typeof Coffee }[] = [
  { value: 'casual', labelKey: 'casual', icon: Coffee },
  { value: 'business', labelKey: 'business', icon: Briefcase },
  { value: 'sport', labelKey: 'sport', icon: Dumbbell },
  { value: 'evening', labelKey: 'evening', icon: Wine }
];

export default function MoodSelector({ selected, onChange }: MoodSelectorProps) {
  const { t } = useLanguage();
  
  return (
    <div className="grid grid-cols-4 gap-2">
      {moods.map((mood) => {
        const Icon = mood.icon;
        const isSelected = selected === mood.value;
        
        return (
          <button
            key={mood.value}
            data-testid={`mood-${mood.value}`}
            onClick={() => onChange(mood.value)}
            className={`flex flex-col items-center justify-center gap-2 h-24 rounded-xl transition-all ${
              isSelected 
                ? 'bg-primary text-primary-foreground' 
                : 'bg-card border border-card-border hover-elevate'
            }`}
          >
            <Icon className="h-7 w-7" />
            <span className="text-sm font-medium">{t(mood.labelKey)}</span>
          </button>
        );
      })}
    </div>
  );
}
