import { Sparkles, Moon, Sun, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import OutfitMiniCard from '@/components/OutfitMiniCard';
import { useTheme } from '@/contexts/ThemeContext';
import type { Outfit } from '@/lib/mockData';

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
  const firstName = userName.split('@')[0];

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="flex items-center justify-between h-16 px-4">
          <div>
            <p className="text-sm text-muted-foreground">Welcome back,</p>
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
        <button
          onClick={onGenerateClick}
          className="w-full h-32 bg-gradient-to-r from-primary to-primary/80 rounded-2xl flex flex-col items-center justify-center gap-2 text-primary-foreground transition-transform active:scale-[0.98]"
          data-testid="button-generate-outfit"
        >
          <div className="h-12 w-12 rounded-full bg-white/20 flex items-center justify-center">
            <Sparkles className="h-6 w-6" />
          </div>
          <span className="text-lg font-semibold">Generate New Outfit</span>
        </button>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Quick Settings</h2>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground mb-1">Last Mood</p>
                <p className="font-medium">Casual</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground mb-1">Weather</p>
                <p className="font-medium">Warm</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Favorite Colors</h2>
          </div>
          <div className="flex gap-2 flex-wrap">
            {['black', 'white', 'blue'].map(color => (
              <Badge key={color} variant="secondary" className="capitalize">
                {color}
              </Badge>
            ))}
          </div>
        </section>

        {recentOutfits.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Recent Outfits</h2>
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-muted-foreground"
                onClick={onViewHistory}
                data-testid="button-view-history"
              >
                View all <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4">
              {recentOutfits.slice(0, 5).map(outfit => (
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
                <p className="font-medium">Tip of the day</p>
                <p className="text-sm text-muted-foreground">
                  Light tops with dark bottoms create a classic, balanced look.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
