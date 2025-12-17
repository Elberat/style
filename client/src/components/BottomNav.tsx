import { Home, Shirt, Sparkles, History, User } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import type { TranslationKey } from '@/lib/i18n';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const navItems: { id: string; icon: typeof Home; labelKey: TranslationKey }[] = [
  { id: 'dashboard', icon: Home, labelKey: 'home' },
  { id: 'wardrobe', icon: Shirt, labelKey: 'wardrobe' },
  { id: 'generate', icon: Sparkles, labelKey: 'generate' },
  { id: 'history', icon: History, labelKey: 'history' },
  { id: 'profile', icon: User, labelKey: 'profile' }
];

export default function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const { t } = useLanguage();
  
  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-card border-t border-card-border z-50">
      <div className="flex items-center justify-around h-full max-w-lg mx-auto px-4">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          const Icon = item.icon;
          
          return (
            <button
              key={item.id}
              data-testid={`nav-${item.id}`}
              onClick={() => onTabChange(item.id)}
              className={`flex flex-col items-center justify-center gap-1 w-16 h-full transition-colors ${
                isActive 
                  ? 'text-primary' 
                  : 'text-muted-foreground'
              }`}
            >
              <Icon className={`h-5 w-5 ${isActive ? 'stroke-[2.5]' : ''}`} />
              <span className="text-xs font-medium">{t(item.labelKey)}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
