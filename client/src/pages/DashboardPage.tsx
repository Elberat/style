import { Sparkles, Moon, Sun, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import OutfitMiniCard from '@/components/OutfitMiniCard';
import { useTheme } from '@/contexts/ThemeContext';
import { useLanguage } from '@/contexts/LanguageContext';
import type { Outfit } from '@/lib/mockData';
import type { TranslationKey } from '@/lib/i18n';
import fashionHeroImage from '@assets/generated_images/fashion_wardrobe_illustration.png';

interface DashboardPageProps {
  userName: string;
  recentOutfits: Outfit[];
  onGenerateClick: () => void;
  onOutfitClick: (outfit: Outfit) => void;
  onViewHistory: () => void;
}

export default function DashboardPage({ 
  userName, 
  recentOutfits, 
  onGenerateClick,
  onOutfitClick,
  onViewHistory
}: DashboardPageProps) {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const firstName = userName.split('@')[0];

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="flex items-center justify-between h-16 px-4">
          <div>
            <p className="text-sm text-muted-foreground">{t('welcomeBack')}</p>
            <h1 className="text-xl font-semibold">{firstName}</h1>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            data-testid="button-theme-toggle"
          >
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
        </div>
      </header>

      <main className="p-4 space-y-6">
        <section className="relative overflow-hidden rounded-2xl">
          <img 
            src={fashionHeroImage} 
            alt="Fashion wardrobe" 
            className="w-full h-40 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <h2 className="text-white text-xl font-bold mb-1">{t('welcome')}</h2>
            <p className="text-white/80 text-sm">{t('welcomeSubtitle')}</p>
          </div>
        </section>

        <button
          onClick={onGenerateClick}
          className="w-full h-24 bg-gradient-to-r from-primary to-primary/80 rounded-2xl flex items-center justify-center gap-3 text-primary-foreground transition-transform active:scale-[0.98]"
          data-testid="button-generate-outfit"
        >
          <div className="h-12 w-12 rounded-full bg-white/20 flex items-center justify-center">
            <Sparkles className="h-6 w-6" />
          </div>
          <span className="text-lg font-semibold">{t('generateNewOutfit')}</span>
        </button>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">{t('quickSettings')}</h2>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground mb-1">{t('lastMood')}</p>
                <p className="font-medium">{t('casual')}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground mb-1">{t('weather')}</p>
                <p className="font-medium">{t('warm')}</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">{t('favoriteColors')}</h2>
          </div>
          <div className="flex gap-2 flex-wrap">
            {['black', 'white', 'blue'].map(color => (
              <Badge key={color} variant="secondary" className="capitalize">
                {t(color as TranslationKey)}
              </Badge>
            ))}
          </div>
        </section>

        {recentOutfits.filter(o => o.liked === true).length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">{t('likedOutfits')}</h2>
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-muted-foreground"
                onClick={onViewHistory}
                data-testid="button-view-favorites"
              >
                {t('viewAll')} <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4">
              {recentOutfits.filter(o => o.liked === true).slice(0, 5).map(outfit => (
                <div key={outfit.id} className="flex-shrink-0 w-36">
                  <OutfitMiniCard 
                    outfit={outfit} 
                    onClick={() => onOutfitClick(outfit)}
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        <section>
          <Card className="bg-accent/50">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Sparkles className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium">{t('tipOfTheDay')}</p>
                <p className="text-sm text-muted-foreground">
                  {t('tipText')}
                </p>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
