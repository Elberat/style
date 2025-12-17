import { useState } from 'react';
import { Button } from '@/components/ui/button';
import ReplaceItemSheet from '../ReplaceItemSheet';
import { mockClothingItems } from '@/lib/mockData';

export default function ReplaceItemSheetExample() {
  const [open, setOpen] = useState(false);
  const tops = mockClothingItems.filter(i => i.category === 'top');
  
  return (
    <div className="p-4">
      <Button onClick={() => setOpen(true)} data-testid="button-open-sheet">
        Replace Top
      </Button>
      <ReplaceItemSheet 
        open={open}
        onClose={() => setOpen(false)}
        type="top"
        alternatives={tops}
        onSelect={(item) => console.log('Selected:', item)}
      />
    </div>
  );
}
