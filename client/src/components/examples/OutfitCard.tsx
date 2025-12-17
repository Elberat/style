import OutfitCard from '../OutfitCard';
import { mockOutfits } from '@/lib/mockData';

export default function OutfitCardExample() {
  return (
    <div className="w-80 p-4 bg-background">
      <OutfitCard 
        outfit={mockOutfits[0]}
        onLike={() => console.log('Liked!')}
        onDislike={() => console.log('Disliked!')}
        onReplace={(type) => console.log('Replace:', type)}
        onNewOutfit={() => console.log('New outfit!')}
      />
    </div>
  );
}
