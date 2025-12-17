import { Heart } from 'lucide-react';
import type { Outfit } from '@/lib/mockData';

interface OutfitMiniCardProps {
  outfit: Outfit;
  onClick?: () => void;
}

export default function OutfitMiniCard({ outfit, onClick }: OutfitMiniCardProps) {
  return (
    <div 
      className="relative rounded-xl overflow-hidden cursor-pointer group hover-elevate"
      onClick={onClick}
      data-testid={`outfit-mini-${outfit.id}`}
    >
      <div className="grid grid-rows-2 aspect-[3/4]">
        <div className="overflow-hidden">
          <img 
            src={outfit.top.imageUrl} 
            alt={outfit.top.type}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="overflow-hidden">
          <img 
            src={outfit.bottom.imageUrl} 
            alt={outfit.bottom.type}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      {outfit.liked && (
        <div className="absolute top-2 right-2">
          <Heart className="h-4 w-4 fill-red-500 text-red-500" />
        </div>
      )}
      <div className="absolute bottom-2 left-2 right-2">
        <span className="text-xs text-white bg-black/50 px-2 py-1 rounded-full">
          {new Date(outfit.createdAt).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
}
