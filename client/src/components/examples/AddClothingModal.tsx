import { useState } from 'react';
import { Button } from '@/components/ui/button';
import AddClothingModal from '../AddClothingModal';

export default function AddClothingModalExample() {
  const [open, setOpen] = useState(false);
  
  return (
    <div className="p-4">
      <Button onClick={() => setOpen(true)} data-testid="button-open-modal">
        Add Clothing
      </Button>
      <AddClothingModal 
        open={open}
        onClose={() => setOpen(false)}
        onAdd={(item) => {
          console.log('Added item:', item);
          setOpen(false);
        }}
      />
    </div>
  );
}
