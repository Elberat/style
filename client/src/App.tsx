import { useState, useEffect } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './lib/queryClient';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import BottomNav from '@/components/BottomNav';
import LoginPage from '@/pages/LoginPage';
import DashboardPage from '@/pages/DashboardPage';
import WardrobePage from '@/pages/WardrobePage';
import GeneratePage from '@/pages/GeneratePage';
import OutfitPage from '@/pages/OutfitPage';
import HistoryPage from '@/pages/HistoryPage';
import ProfilePage from '@/pages/ProfilePage';
import { mockClothingItems, mockOutfits, colorOptions, type ClothingItem, type Outfit } from '@/lib/mockData';
import { useToast } from '@/hooks/use-toast';

type Page = 'dashboard' | 'wardrobe' | 'generate' | 'outfit' | 'history' | 'profile';

function AppContent() {
  const { user, isAuthenticated, login, register, logout } = useAuth();
  const { toast } = useToast();
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // todo: remove mock functionality - replace with API data
  const [wardrobeItems, setWardrobeItems] = useState<ClothingItem[]>(mockClothingItems);
  const [outfits, setOutfits] = useState<Outfit[]>(mockOutfits);
  const [currentOutfit, setCurrentOutfit] = useState<Outfit | null>(null);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'generate') {
      setCurrentPage('generate');
    } else {
      setCurrentPage(tab as Page);
    }
  };

  const handleGenerateOutfit = (settings: { mood: 'casual' | 'business' | 'sport' | 'evening'; weather: 'hot' | 'warm' | 'cool' | 'cold'; colors: string[] }) => {
    // todo: remove mock functionality - replace with actual generation algorithm
    const tops = wardrobeItems.filter(i => i.category === 'top');
    const bottoms = wardrobeItems.filter(i => i.category === 'bottom');
    
    if (tops.length === 0 || bottoms.length === 0) {
      toast({
        title: 'Not enough items',
        description: 'Please add at least one top and one bottom to your wardrobe.',
        variant: 'destructive'
      });
      return;
    }

    const randomTop = tops[Math.floor(Math.random() * tops.length)];
    const randomBottom = bottoms[Math.floor(Math.random() * bottoms.length)];
    
    const newOutfit: Outfit = {
      id: Date.now().toString(),
      userId: '1',
      top: randomTop,
      bottom: randomBottom,
      weather: settings.weather,
      mood: settings.mood,
      liked: null,
      createdAt: new Date()
    };
    
    setCurrentOutfit(newOutfit);
    setCurrentPage('outfit');
    toast({
      title: 'Outfit Generated!',
      description: 'Here is your new outfit suggestion.'
    });
  };

  const handleLikeOutfit = () => {
    if (currentOutfit) {
      const likedOutfit = { ...currentOutfit, liked: true };
      setOutfits(prev => [likedOutfit, ...prev]);
      setCurrentOutfit(likedOutfit);
      toast({
        title: 'Saved!',
        description: 'Outfit added to your favorites.'
      });
    }
  };

  const handleDislikeOutfit = () => {
    if (currentOutfit) {
      handleGenerateOutfit({
        mood: currentOutfit.mood,
        weather: currentOutfit.weather,
        colors: []
      });
    }
  };

  const handleReplaceItem = (type: 'top' | 'bottom', item: ClothingItem) => {
    if (currentOutfit) {
      const updatedOutfit = {
        ...currentOutfit,
        [type]: item
      };
      setCurrentOutfit(updatedOutfit);
    }
  };

  const handleAddItem = (item: Omit<ClothingItem, 'id' | 'userId' | 'tags' | 'colorHex'> & { imageUrl: string }) => {
    const colorData = colorOptions.find(c => c.name === item.color);
    const newItem: ClothingItem = {
      id: Date.now().toString(),
      userId: '1',
      category: item.category,
      type: item.type,
      color: item.color,
      colorHex: colorData?.hex || '#888888',
      imageUrl: item.imageUrl,
      tags: [item.type, item.color],
      warmth: item.warmth,
      formality: item.formality
    };
    setWardrobeItems(prev => [newItem, ...prev]);
    toast({
      title: 'Item Added!',
      description: `${item.color} ${item.type} has been added to your wardrobe.`
    });
  };

  const handleDeleteItem = (id: string) => {
    setWardrobeItems(prev => prev.filter(item => item.id !== id));
    toast({
      title: 'Item Removed',
      description: 'The item has been removed from your wardrobe.'
    });
  };

  if (!isAuthenticated) {
    return (
      <LoginPage
        onLogin={async (email, password) => {
          await login(email, password);
          toast({
            title: 'Welcome back!',
            description: 'You have successfully signed in.'
          });
        }}
        onRegister={async (email, password, gender) => {
          await register(email, password, gender);
          toast({
            title: 'Account created!',
            description: 'Welcome to StyleMix.'
          });
        }}
      />
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return (
          <DashboardPage
            userName={user?.email || ''}
            recentOutfits={outfits}
            onGenerateClick={() => {
              setCurrentPage('generate');
              setActiveTab('generate');
            }}
            onOutfitClick={(outfit) => {
              setCurrentOutfit(outfit);
              setCurrentPage('outfit');
            }}
            onViewHistory={() => {
              setCurrentPage('history');
              setActiveTab('history');
            }}
          />
        );
      case 'wardrobe':
        return (
          <WardrobePage
            items={wardrobeItems}
            onAddItem={handleAddItem}
            onDeleteItem={handleDeleteItem}
          />
        );
      case 'generate':
        return (
          <GeneratePage
            onBack={() => {
              setCurrentPage('dashboard');
              setActiveTab('dashboard');
            }}
            onGenerate={handleGenerateOutfit}
          />
        );
      case 'outfit':
        if (!currentOutfit) {
          setCurrentPage('dashboard');
          return null;
        }
        return (
          <OutfitPage
            outfit={currentOutfit}
            alternatives={wardrobeItems}
            onBack={() => {
              setCurrentPage('dashboard');
              setActiveTab('dashboard');
            }}
            onLike={handleLikeOutfit}
            onDislike={handleDislikeOutfit}
            onReplace={handleReplaceItem}
            onNewOutfit={() => handleGenerateOutfit({
              mood: currentOutfit.mood,
              weather: currentOutfit.weather,
              colors: []
            })}
          />
        );
      case 'history':
        return (
          <HistoryPage
            outfits={outfits}
            onOutfitClick={(outfit) => {
              setCurrentOutfit(outfit);
              setCurrentPage('outfit');
            }}
          />
        );
      case 'profile':
        return (
          <ProfilePage
            user={{
              email: user?.email || '',
              gender: user?.gender || 'female',
              preferences: user?.preferences || { favoriteColors: [], defaultWeather: 'warm' }
            }}
            stats={{
              wardrobeCount: wardrobeItems.length,
              outfitCount: outfits.length,
              likedCount: outfits.filter(o => o.liked).length
            }}
            onLogout={() => {
              logout();
              toast({
                title: 'Signed out',
                description: 'See you next time!'
              });
            }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {renderPage()}
      {currentPage !== 'generate' && currentPage !== 'outfit' && (
        <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
      )}
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider>
          <AuthProvider>
            <AppContent />
            <Toaster />
          </AuthProvider>
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
