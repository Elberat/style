import { Sun, CloudSun, Cloud, Snowflake } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import type { TranslationKey } from '@/lib/i18n';

type Weather = 'hot' | 'warm' | 'cool' | 'cold';

interface WeatherSelectorProps {
  selected: Weather;
  onChange: (weather: Weather) => void;
}

const weathers: { value: Weather; labelKey: TranslationKey; temp: string; icon: typeof Sun; color: string }[] = [
  { value: 'hot', labelKey: 'hot', temp: '>25C', icon: Sun, color: 'text-orange-500' },
  { value: 'warm', labelKey: 'warm', temp: '15-25C', icon: CloudSun, color: 'text-yellow-500' },
  { value: 'cool', labelKey: 'cool', temp: '5-15C', icon: Cloud, color: 'text-blue-400' },
  { value: 'cold', labelKey: 'cold', temp: '<5C', icon: Snowflake, color: 'text-cyan-400' }
];

export default function WeatherSelector({ selected, onChange }: WeatherSelectorProps) {
  const { t } = useLanguage();
  
  return (
    <div className="grid grid-cols-4 gap-2">
      {weathers.map((weather) => {
        const Icon = weather.icon;
        const isSelected = selected === weather.value;
        
        return (
          <button
            key={weather.value}
            data-testid={`weather-${weather.value}`}
            onClick={() => onChange(weather.value)}
            className={`flex flex-col items-center justify-center gap-1 h-[5.5rem] rounded-xl transition-all ${
              isSelected 
                ? 'bg-primary text-primary-foreground' 
                : 'bg-card border border-card-border hover-elevate'
            }`}
          >
            <Icon className={`h-7 w-7 ${!isSelected ? weather.color : ''}`} />
            <span className="text-sm font-medium">{t(weather.labelKey)}</span>
            <span className={`text-xs ${isSelected ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
              {weather.temp}
            </span>
          </button>
        );
      })}
    </div>
  );
}
