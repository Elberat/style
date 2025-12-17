import { Trash2, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { ClothingItem } from '@/lib/mockData';

interface ClothingCardProps {
  item: ClothingItem;
  onDelete?: (id: string) => void;
  showDelete?: boolean;
  onClick?: () => void;
  isDeleting?: boolean;
}

export default function ClothingCard({ item, onDelete, showDelete = false, onClick, isDeleting = false }: ClothingCardProps) {
  return (
    <div 
      className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer"
      onClick={onClick}
      data-testid={`clothing-card-${item.id}`}
    >
      <img 
        src={item.imageUrl} 
        alt={`${item.color} ${item.type}`}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="absolute bottom-0 left-0 right-0 p-3">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="secondary" className="text-xs capitalize bg-white/90 text-foreground">
              {item.type}
            </Badge>
            <div 
              className="h-4 w-4 rounded-full border border-white/50"
              style={{ backgroundColor: item.colorHex }}
            />
          </div>
        </div>
      </div>
      {showDelete && (
        <button
          data-testid={`delete-clothing-${item.id}`}
          onClick={(e) => {
            e.stopPropagation();
            if (!isDeleting) {
              onDelete?.(item.id);
            }
          }}
          disabled={isDeleting}
          className={`absolute top-2 right-2 h-8 w-8 rounded-full bg-destructive/90 text-destructive-foreground flex items-center justify-center transition-opacity ${isDeleting ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
        >
          {isDeleting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Trash2 className="h-4 w-4" />
          )}
        </button>
      )}
    </div>
  );
}
