import OutfitMiniCard from '../OutfitMiniCard';
import { mockOutfits } from '@/lib/mockData';

export default function OutfitMiniCardExample() {
  return (
    <div className="w-40 p-4 bg-background">
      <OutfitMiniCard 
        outfit={mockOutfits[0]}
        onClick={() => console.log('Outfit clicked!')}
      />
    </div>
  );
}
