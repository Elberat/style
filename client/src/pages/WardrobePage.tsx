import { useState } from 'react';
import { Plus, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import ClothingCard from '@/components/ClothingCard';
import AddClothingModal from '@/components/AddClothingModal';
import { useLanguage } from '@/contexts/LanguageContext';
import type { ClothingItem } from '@/lib/mockData';

interface WardrobePageProps {
  items: ClothingItem[];
  onAddItem: (item: Omit<ClothingItem, 'id' | 'userId' | 'tags' | 'colorHex' | 'imageUrl'> & { imageUrl: string }) => void;
  onDeleteItem: (id: string) => void;
  isAddingItem?: boolean;
  deletingItemId?: string | null;
  onAddSuccess?: () => void;
}

type FilterCategory = 'all' | 'top' | 'bottom';

export default function WardrobePage({ items, onAddItem, onDeleteItem, isAddingItem = false, deletingItemId = null, onAddSuccess }: WardrobePageProps) {
  const { t } = useLanguage();
  const [showAddModal, setShowAddModal] = useState(false);
  const [filter, setFilter] = useState<FilterCategory>('all');

  const filteredItems = filter === 'all' 
    ? items 
    : items.filter(item => item.category === filter);

  const topCount = items.filter(i => i.category === 'top').length;
  const bottomCount = items.filter(i => i.category === 'bottom').length;

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="flex items-center justify-between h-16 px-4 gap-2">
          <h1 className="text-xl font-semibold">{t('myWardrobe')}</h1>
          <div className="flex items-center gap-2">
            <Badge variant="secondary">{items.length} {t('items')}</Badge>
            <Button
              size="icon"
              onClick={() => setShowAddModal(true)}
              data-testid="button-add-fab"
            >
              <Plus className="h-5 w-5" />
            </Button>
          </div>
        </div>
        
        <div className="flex gap-2 px-4 pb-3 overflow-x-auto scrollbar-hide">
          <Button
            size="sm"
            variant={filter === 'all' ? 'default' : 'outline'}
            onClick={() => setFilter('all')}
            data-testid="filter-all"
          >
            {t('all')} ({items.length})
          </Button>
          <Button
            size="sm"
            variant={filter === 'top' ? 'default' : 'outline'}
            onClick={() => setFilter('top')}
            data-testid="filter-tops"
          >
            {t('tops')} ({topCount})
          </Button>
          <Button
            size="sm"
            variant={filter === 'bottom' ? 'default' : 'outline'}
            onClick={() => setFilter('bottom')}
            data-testid="filter-bottoms"
          >
            {t('bottoms')} ({bottomCount})
          </Button>
        </div>
      </header>

      <main className="p-4">
        {filteredItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="h-24 w-24 rounded-full bg-muted flex items-center justify-center mb-4">
              <Filter className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium mb-2">{t('noItemsYet')}</h3>
            <p className="text-muted-foreground mb-6">
              {t('addClothesToStart')}
            </p>
            <Button onClick={() => setShowAddModal(true)} data-testid="button-add-first">
              <Plus className="h-4 w-4 mr-2" />
              {t('addFirstItem')}
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredItems.map(item => (
              <ClothingCard
                key={item.id}
                item={item}
                showDelete
                onDelete={onDeleteItem}
                isDeleting={deletingItemId === item.id}
              />
            ))}
          </div>
        )}
      </main>

      <AddClothingModal
        open={showAddModal}
        onClose={() => !isAddingItem && setShowAddModal(false)}
        onAdd={(item) => {
          onAddItem({
            category: item.category,
            type: item.type as ClothingItem['type'],
            color: item.color,
            warmth: item.warmth,
            formality: item.formality,
            imageUrl: item.imageUrl
          });
        }}
        isLoading={isAddingItem}
        onSuccess={() => setShowAddModal(false)}
      />
    </div>
  );
}
