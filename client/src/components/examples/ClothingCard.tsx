import ClothingCard from '../ClothingCard';
import { mockClothingItems } from '@/lib/mockData';

export default function ClothingCardExample() {
  return (
    <div className="w-48">
      <ClothingCard 
        item={mockClothingItems[0]} 
        showDelete={true}
        onDelete={(id) => console.log('Delete item:', id)}
        onClick={() => console.log('Card clicked')}
      />
    </div>
  );
}
