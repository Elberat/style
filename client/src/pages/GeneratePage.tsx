import { useState } from 'react';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import MoodSelector from '@/components/MoodSelector';
import WeatherSelector from '@/components/WeatherSelector';
import ColorChip from '@/components/ColorChip';
import { colorOptions } from '@/lib/mockData';

type Mood = 'casual' | 'business' | 'sport' | 'evening';
type Weather = 'hot' | 'warm' | 'cool' | 'cold';

interface GeneratePageProps {
  onBack: () => void;
  onGenerate: (settings: { mood: Mood; weather: Weather; colors: string[] }) => void;
}

export default function GeneratePage({ onBack, onGenerate }: GeneratePageProps) {
  const [mood, setMood] = useState<Mood>('casual');
  const [weather, setWeather] = useState<Weather>('warm');
  const [selectedColors, setSelectedColors] = useState<string[]>(['black', 'white']);

  const toggleColor = (color: string) => {
    setSelectedColors(prev =>
      prev.includes(color)
        ? prev.filter(c => c !== color)
        : [...prev, color]
    );
  };

  const handleGenerate = () => {
    onGenerate({ mood, weather, colors: selectedColors });
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="flex items-center h-16 px-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            data-testid="button-back"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-semibold ml-2">Create Outfit</h1>
        </div>
      </header>

      <main className="p-4 space-y-8">
        <section>
          <h2 className="text-lg font-semibold mb-4">Mood</h2>
          <MoodSelector selected={mood} onChange={setMood} />
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-4">Weather</h2>
          <WeatherSelector selected={weather} onChange={setWeather} />
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-4">
            Color Preferences
            {selectedColors.length > 0 && (
              <span className="text-muted-foreground font-normal text-sm ml-2">
                ({selectedColors.length} selected)
              </span>
            )}
          </h2>
          <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4">
            {colorOptions.map(color => (
              <ColorChip
                key={color.name}
                color={color.name}
                hex={color.hex}
                label={color.label}
                selected={selectedColors.includes(color.name)}
                onToggle={() => toggleColor(color.name)}
              />
            ))}
          </div>
        </section>

        <section className="pt-4">
          <div className="bg-card rounded-xl p-4 border border-card-border">
            <h3 className="font-medium mb-2">Summary</h3>
            <div className="space-y-1 text-sm text-muted-foreground">
              <p>Style: <span className="text-foreground capitalize">{mood}</span></p>
              <p>Weather: <span className="text-foreground capitalize">{weather}</span></p>
              <p>Colors: <span className="text-foreground capitalize">{selectedColors.join(', ') || 'Any'}</span></p>
            </div>
          </div>
        </section>
      </main>

      <div className="fixed bottom-20 left-0 right-0 p-4 bg-background border-t border-border">
        <Button 
          className="w-full h-14 text-lg"
          onClick={handleGenerate}
          data-testid="button-create-outfit"
        >
          <Sparkles className="h-5 w-5 mr-2" />
          Create Outfit
        </Button>
      </div>
    </div>
  );
}
