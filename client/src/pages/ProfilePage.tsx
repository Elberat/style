import { LogOut, Moon, Sun, User, Shirt, Heart, Settings, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useTheme } from '@/contexts/ThemeContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { colorOptions } from '@/lib/mockData';
import type { TranslationKey } from '@/lib/i18n';

interface ProfilePageProps {
  user: {
    email: string;
    gender: 'male' | 'female';
    preferences: {
      favoriteColors: string[];
      defaultWeather: 'hot' | 'warm' | 'cool' | 'cold';
    };
  };
  stats: {
    wardrobeCount: number;
    outfitCount: number;
    likedCount: number;
  };
  onLogout: () => void;
}

export default function ProfilePage({ user, stats, onLogout }: ProfilePageProps) {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="flex items-center justify-between h-16 px-4 gap-2">
          <h1 className="text-xl font-semibold">{t('profile')}</h1>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setLanguage(language === 'ru' ? 'en' : 'ru')}
              data-testid="button-language-toggle"
            >
              <Globe className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </header>

      <main className="p-4 space-y-6">
        <section className="text-center py-6">
          <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <User className="h-10 w-10 text-primary" />
          </div>
          <h2 className="text-lg font-semibold">{user.email}</h2>
          <Badge variant="secondary" className="mt-2 capitalize">{t(user.gender as TranslationKey)}</Badge>
        </section>

        <section>
          <div className="grid grid-cols-3 gap-3">
            <Card>
              <CardContent className="p-4 text-center">
                <Shirt className="h-5 w-5 mx-auto mb-2 text-muted-foreground" />
                <p className="text-2xl font-bold">{stats.wardrobeCount}</p>
                <p className="text-xs text-muted-foreground">{t('wardrobeItems')}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <Settings className="h-5 w-5 mx-auto mb-2 text-muted-foreground" />
                <p className="text-2xl font-bold">{stats.outfitCount}</p>
                <p className="text-xs text-muted-foreground">{t('outfitsGenerated')}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <Heart className="h-5 w-5 mx-auto mb-2 text-muted-foreground" />
                <p className="text-2xl font-bold">{stats.likedCount}</p>
                <p className="text-xs text-muted-foreground">{t('likedOutfits')}</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section>
          <Card>
            <CardContent className="p-4 space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">{t('favoriteColors')}</p>
                <div className="flex gap-2 flex-wrap">
                  {user.preferences.favoriteColors.length > 0 ? (
                    user.preferences.favoriteColors.map(color => {
                      const colorData = colorOptions.find(c => c.name === color);
                      return (
                        <div key={color} className="flex items-center gap-1.5">
                          <div 
                            className="h-4 w-4 rounded-full border border-border"
                            style={{ backgroundColor: colorData?.hex || '#ccc' }}
                          />
                          <span className="text-sm capitalize">{t(color as TranslationKey)}</span>
                        </div>
                      );
                    })
                  ) : (
                    <span className="text-sm text-muted-foreground">{t('noFavoritesSet')}</span>
                  )}
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">{t('defaultWeather')}</p>
                <Badge variant="outline" className="capitalize">{t(user.preferences.defaultWeather as TranslationKey)}</Badge>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="pt-4">
          <Button 
            variant="outline" 
            className="w-full text-destructive border-destructive/30 hover:bg-destructive/10"
            onClick={onLogout}
            data-testid="button-logout"
          >
            <LogOut className="h-4 w-4 mr-2" />
            {t('signOut')}
          </Button>
        </section>
      </main>
    </div>
  );
}
