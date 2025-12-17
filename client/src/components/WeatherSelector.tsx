import { Sun, CloudSun, Cloud, Snowflake } from 'lucide-react';

type Weather = 'hot' | 'warm' | 'cool' | 'cold';

interface WeatherSelectorProps {
  selected: Weather;
  onChange: (weather: Weather) => void;
}

const weathers = [
  { value: 'hot' as Weather, label: 'Hot', temp: '>25C', icon: Sun, color: 'text-orange-500' },
  { value: 'warm' as Weather, label: 'Warm', temp: '15-25C', icon: CloudSun, color: 'text-yellow-500' },
  { value: 'cool' as Weather, label: 'Cool', temp: '5-15C', icon: Cloud, color: 'text-blue-400' },
  { value: 'cold' as Weather, label: 'Cold', temp: '<5C', icon: Snowflake, color: 'text-cyan-400' }
];

export default function WeatherSelector({ selected, onChange }: WeatherSelectorProps) {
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
            className={`flex flex-col items-center justify-center gap-0.5 h-[4.5rem] rounded-xl transition-all ${
              isSelected 
                ? 'bg-primary text-primary-foreground' 
                : 'bg-card border border-card-border hover-elevate'
            }`}
          >
            <Icon className={`h-6 w-6 ${!isSelected ? weather.color : ''}`} />
            <span className="text-xs font-medium">{weather.label}</span>
            <span className={`text-[10px] ${isSelected ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
              {weather.temp}
            </span>
          </button>
        );
      })}
    </div>
  );
}
