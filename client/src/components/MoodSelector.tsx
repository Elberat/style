import { Coffee, Briefcase, Dumbbell, Wine } from 'lucide-react';

type Mood = 'casual' | 'business' | 'sport' | 'evening';

interface MoodSelectorProps {
  selected: Mood;
  onChange: (mood: Mood) => void;
}

const moods = [
  { value: 'casual' as Mood, label: 'Casual', icon: Coffee, color: 'bg-blue-500' },
  { value: 'business' as Mood, label: 'Business', icon: Briefcase, color: 'bg-gray-700' },
  { value: 'sport' as Mood, label: 'Sport', icon: Dumbbell, color: 'bg-green-500' },
  { value: 'evening' as Mood, label: 'Evening', icon: Wine, color: 'bg-purple-500' }
];

export default function MoodSelector({ selected, onChange }: MoodSelectorProps) {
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
            className={`flex flex-col items-center justify-center gap-1.5 h-20 rounded-xl transition-all ${
              isSelected 
                ? 'bg-primary text-primary-foreground' 
                : 'bg-card border border-card-border hover-elevate'
            }`}
          >
            <Icon className="h-6 w-6" />
            <span className="text-xs font-medium">{mood.label}</span>
          </button>
        );
      })}
    </div>
  );
}
