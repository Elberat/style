import { ArrowLeft, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import OutfitMiniCard from '@/components/OutfitMiniCard';
import { useLanguage } from '@/contexts/LanguageContext';
import type { Outfit } from '@/lib/mockData';

interface FavoritesPageProps {
  outfits: Outfit[];
  onBack: () => void;
  onOutfitClick: (outfit: Outfit) => void;
}

export default function FavoritesPage({ outfits, onBack, onOutfitClick }: FavoritesPageProps) {
  const { t } = useLanguage();
  const likedOutfits = outfits.filter(o => o.liked === true);

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="flex items-center h-12 px-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            data-testid="button-back-favorites"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-semibold ml-2">{t('favorites')}</h1>
        </div>
      </header>

      <main className="p-4">
        {likedOutfits.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <Heart className="h-8 w-8 text-muted-foreground" />
            </div>
            <h2 className="text-lg font-semibold mb-1">{t('noFavorites')}</h2>
            <p className="text-muted-foreground text-sm">{t('noFavoritesSubtitle')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {likedOutfits.map(outfit => (
              <OutfitMiniCard
                key={outfit.id}
                outfit={outfit}
                onClick={() => onOutfitClick(outfit)}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
