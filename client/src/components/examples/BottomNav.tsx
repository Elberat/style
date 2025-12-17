import { useState } from 'react';
import BottomNav from '../BottomNav';

export default function BottomNavExample() {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  return (
    <div className="relative h-20 bg-background">
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
