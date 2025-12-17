import { ThumbsUp, ThumbsDown, RefreshCw, Dice5, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Outfit } from '@/lib/mockData';

interface OutfitCardProps {
  outfit: Outfit;
  onLike?: () => void;
  onDislike?: () => void;
  onReplace?: (type: 'top' | 'bottom') => void;
  onNewOutfit?: () => void;
  showActions?: boolean;
  isLiking?: boolean;
  isGenerating?: boolean;
}

export default function OutfitCard({ 
  outfit, 
  onLike, 
  onDislike, 
  onReplace, 
  onNewOutfit,
  showActions = true,
  isLiking = false,
  isGenerating = false
}: OutfitCardProps) {
  return (
    <div className="flex flex-col gap-4">
      <div 
        className="relative aspect-square rounded-2xl overflow-hidden cursor-pointer group"
        onClick={() => onReplace?.('top')}
        data-testid="outfit-top-card"
      >
        <img 
          src={outfit.top.imageUrl} 
          alt={`${outfit.top.color} ${outfit.top.type}`}
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-3 left-3 flex gap-2">
          <Badge variant="secondary" className="bg-white/90 text-foreground capitalize">
            {outfit.top.type}
          </Badge>
          <div 
            className="h-6 w-6 rounded-full border-2 border-white"
            style={{ backgroundColor: outfit.top.colorHex }}
          />
        </div>
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <RefreshCw className="h-8 w-8 text-white" />
        </div>
      </div>
      
      <div 
        className="relative aspect-square rounded-2xl overflow-hidden cursor-pointer group"
        onClick={() => onReplace?.('bottom')}
        data-testid="outfit-bottom-card"
      >
        <img 
          src={outfit.bottom.imageUrl} 
          alt={`${outfit.bottom.color} ${outfit.bottom.type}`}
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-3 left-3 flex gap-2">
          <Badge variant="secondary" className="bg-white/90 text-foreground capitalize">
            {outfit.bottom.type}
          </Badge>
          <div 
            className="h-6 w-6 rounded-full border-2 border-white"
            style={{ backgroundColor: outfit.bottom.colorHex }}
          />
        </div>
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <RefreshCw className="h-8 w-8 text-white" />
        </div>
      </div>
      
      {showActions && (
        <div className="flex items-center justify-between gap-4 pt-2">
          <Button
            size="icon"
            variant="outline"
            className="h-14 w-14 rounded-full"
            onClick={onDislike}
            disabled={isLiking || isGenerating}
            data-testid="button-dislike"
          >
            {isGenerating ? (
              <Loader2 className="h-6 w-6 animate-spin" />
            ) : (
              <ThumbsDown className="h-6 w-6" />
            )}
          </Button>
          
          <Button
            size="icon"
            variant="outline"
            className="h-14 w-14 rounded-full"
            onClick={onNewOutfit}
            disabled={isLiking || isGenerating}
            data-testid="button-new-outfit"
          >
            {isGenerating ? (
              <Loader2 className="h-6 w-6 animate-spin" />
            ) : (
              <Dice5 className="h-6 w-6" />
            )}
          </Button>
          
          <Button
            size="icon"
            className="h-14 w-14 rounded-full bg-green-500 hover:bg-green-600 text-white border-0"
            onClick={onLike}
            disabled={isLiking || isGenerating}
            data-testid="button-like"
          >
            {isLiking ? (
              <Loader2 className="h-6 w-6 animate-spin" />
            ) : (
              <ThumbsUp className="h-6 w-6" />
            )}
          </Button>
        </div>
      )}
    </div>
  );
}
