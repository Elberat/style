import { Heart } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import OutfitMiniCard from '@/components/OutfitMiniCard';
import type { Outfit } from '@/lib/mockData';

interface HistoryPageProps {
  outfits: Outfit[];
  onOutfitClick: (outfit: Outfit) => void;
}

export default function HistoryPage({ outfits, onOutfitClick }: HistoryPageProps) {
  const likedOutfits = outfits.filter(o => o.liked);

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="flex items-center justify-between h-16 px-4">
          <h1 className="text-xl font-semibold">Outfit History</h1>
          <Badge variant="secondary" className="gap-1">
            <Heart className="h-3 w-3" />
            {likedOutfits.length} saved
          </Badge>
        </div>
      </header>

      <main className="p-4">
        {outfits.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="h-24 w-24 rounded-full bg-muted flex items-center justify-center mb-4">
              <Heart className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium mb-2">No outfits yet</h3>
            <p className="text-muted-foreground">
              Generate some outfits and save your favorites
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {outfits.map(outfit => (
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
