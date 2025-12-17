import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import type { ClothingItem } from '@/lib/mockData';

interface ReplaceItemSheetProps {
  open: boolean;
  onClose: () => void;
  type: 'top' | 'bottom';
  alternatives: ClothingItem[];
  onSelect: (item: ClothingItem) => void;
}

export default function ReplaceItemSheet({ 
  open, 
  onClose, 
  type, 
  alternatives, 
  onSelect 
}: ReplaceItemSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent side="bottom" className="h-[50vh] rounded-t-2xl">
        <SheetHeader>
          <SheetTitle className="capitalize">Replace {type}</SheetTitle>
        </SheetHeader>
        
        <div className="flex gap-4 overflow-x-auto py-4 px-1">
          {alternatives.map((item) => (
            <button
              key={item.id}
              data-testid={`replace-option-${item.id}`}
              onClick={() => {
                onSelect(item);
                onClose();
              }}
              className="flex-shrink-0 w-32 group"
            >
              <div className="aspect-square rounded-xl overflow-hidden mb-2">
                <img 
                  src={item.imageUrl}
                  alt={item.type}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-sm text-center capitalize text-muted-foreground group-hover:text-foreground transition-colors">
                {item.color} {item.type}
              </p>
            </button>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}
