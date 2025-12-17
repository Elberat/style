import { useState } from 'react';
import ColorChip from '../ColorChip';
import { colorOptions } from '@/lib/mockData';

export default function ColorChipExample() {
  const [selected, setSelected] = useState<string[]>(['blue', 'black']);
  
  const toggleColor = (color: string) => {
    setSelected(prev => 
      prev.includes(color) 
        ? prev.filter(c => c !== color)
        : [...prev, color]
    );
  };
  
  return (
    <div className="flex gap-3 flex-wrap p-4 bg-background">
      {colorOptions.slice(0, 4).map(color => (
        <ColorChip
          key={color.name}
          color={color.name}
          hex={color.hex}
          label={color.label}
          selected={selected.includes(color.name)}
          onToggle={() => toggleColor(color.name)}
        />
      ))}
    </div>
  );
}
