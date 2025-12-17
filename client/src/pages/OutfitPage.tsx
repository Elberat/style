import { useState } from 'react';
import { ArrowLeft, Sun, CloudSun, Cloud, Snowflake } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import OutfitCard from '@/components/OutfitCard';
import ReplaceItemSheet from '@/components/ReplaceItemSheet';
import { useLanguage } from '@/contexts/LanguageContext';
import type { Outfit, ClothingItem } from '@/lib/mockData';
import type { TranslationKey } from '@/lib/i18n';

interface OutfitPageProps {
  outfit: Outfit;
  alternatives: ClothingItem[];
  onBack: () => void;
  onLike: () => void;
  onDislike: () => void;
  onReplace: (type: 'top' | 'bottom', item: ClothingItem) => void;
  onNewOutfit: () => void;
  isLiking?: boolean;
  isGenerating?: boolean;
}

const weatherIcons = {
  hot: Sun,
  warm: CloudSun,
  cool: Cloud,
  cold: Snowflake
};

export default function OutfitPage({ 
  outfit, 
  alternatives,
  onBack, 
  onLike, 
  onDislike, 
  onReplace,
  onNewOutfit,
  isLiking = false,
  isGenerating = false
}: OutfitPageProps) {
  const { t } = useLanguage();
  const [replaceType, setReplaceType] = useState<'top' | 'bottom' | null>(null);
  
  const WeatherIcon = weatherIcons[outfit.weather];
  const typeAlternatives = replaceType 
    ? alternatives.filter(a => a.category === replaceType && a.id !== (replaceType === 'top' ? outfit.top.id : outfit.bottom.id))
    : [];

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="flex items-center justify-between h-16 px-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            data-testid="button-back"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-semibold">{t('yourOutfit')}</h1>
          <div className="w-9" />
        </div>
      </header>

      <main className="p-4 space-y-4">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="secondary" className="capitalize">
            {t(outfit.mood as TranslationKey)}
          </Badge>
          <Badge variant="outline" className="gap-1">
            <WeatherIcon className="h-3 w-3" />
            {t(outfit.weather as TranslationKey)}
          </Badge>
        </div>

        <OutfitCard
          outfit={outfit}
          onLike={onLike}
          onDislike={onDislike}
          onReplace={(type) => setReplaceType(type)}
          onNewOutfit={onNewOutfit}
          isLiking={isLiking}
          isGenerating={isGenerating}
        />

        <p className="text-center text-sm text-muted-foreground pt-2">
          {t('tapToReplace')}
        </p>
      </main>

      <ReplaceItemSheet
        open={replaceType !== null}
        onClose={() => setReplaceType(null)}
        type={replaceType || 'top'}
        alternatives={typeAlternatives}
        onSelect={(item) => {
          if (replaceType) {
            onReplace(replaceType, item);
          }
        }}
      />
    </div>
  );
}
