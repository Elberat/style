import { useState } from 'react';
import MoodSelector from '../MoodSelector';

export default function MoodSelectorExample() {
  const [mood, setMood] = useState<'casual' | 'business' | 'sport' | 'evening'>('casual');
  
  return (
    <div className="w-80 p-4 bg-background">
      <MoodSelector selected={mood} onChange={setMood} />
    </div>
  );
}
