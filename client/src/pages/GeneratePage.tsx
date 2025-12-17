import { useState } from 'react';
import { ArrowLeft, Sparkles, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import MoodSelector from '@/components/MoodSelector';
import WeatherSelector from '@/components/WeatherSelector';
import ColorChip from '@/components/ColorChip';
import { colorOptions } from '@/lib/mockData';
import { useLanguage } from '@/contexts/LanguageContext';

type Mood = 'casual' | 'business' | 'sport' | 'evening';
type Weather = 'hot' | 'warm' | 'cool' | 'cold';

interface GeneratePageProps {
  onBack: () => void;
  onGenerate: (settings: { mood: Mood; weather: Weather; colors: string[] }) => void;
  isGenerating?: boolean;
}

export default function GeneratePage({ onBack, onGenerate, isGenerating = false }: GeneratePageProps) {
  const { t } = useLanguage();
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
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="flex items-center h-12 px-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            data-testid="button-back"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-semibold ml-2">{t('createOutfit')}</h1>
        </div>
      </header>

      <main className="p-4 space-y-6">
        <section>
          <h2 className="text-base font-semibold mb-3">{t('mood')}</h2>
          <MoodSelector selected={mood} onChange={setMood} />
        </section>

        <section>
          <h2 className="text-base font-semibold mb-3">{t('weather')}</h2>
          <WeatherSelector selected={weather} onChange={setWeather} />
        </section>

        <section>
          <h2 className="text-base font-semibold mb-3">
            {t('colors')}
            {selectedColors.length > 0 && (
              <span className="text-muted-foreground font-normal text-xs ml-1">
                ({selectedColors.length})
              </span>
            )}
          </h2>
          <div className="flex gap-3 overflow-x-auto pb-2 pt-1 -mx-4 px-4 scrollbar-hide">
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

        <section className="pt-2">
          <Button 
            className="w-full h-14 text-base"
            onClick={handleGenerate}
            disabled={isGenerating}
            data-testid="button-create-outfit"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                {t('generating')}
              </>
            ) : (
              <>
                <Sparkles className="h-5 w-5 mr-2" />
                {t('createOutfit')}
              </>
            )}
          </Button>
        </section>
      </main>
    </div>
  );
}
