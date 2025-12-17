import { useState } from 'react';
import { QueryClientProvider, useQuery, useMutation } from '@tanstack/react-query';
import { queryClient, apiRequest } from './lib/queryClient';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { ThemeProvider, useTheme } from '@/contexts/ThemeContext';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { LanguageProvider, useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Moon, Sun } from 'lucide-react';
import BottomNav from '@/components/BottomNav';
import LoginPage from '@/pages/LoginPage';
import DashboardPage from '@/pages/DashboardPage';
import WardrobePage from '@/pages/WardrobePage';
import GeneratePage from '@/pages/GeneratePage';
import OutfitPage from '@/pages/OutfitPage';
import HistoryPage from '@/pages/HistoryPage';
import ProfilePage from '@/pages/ProfilePage';
import FavoritesPage from '@/pages/FavoritesPage';
import { colorOptions } from '@/lib/mockData';
import { useToast } from '@/hooks/use-toast';
import type { ClothingItem as MockClothingItem, Outfit as MockOutfit } from '@/lib/mockData';

type Page = 'dashboard' | 'wardrobe' | 'generate' | 'outfit' | 'history' | 'profile' | 'favorites';

interface ApiClothingItem {
  id: string;
  userId: string;
  category: 'top' | 'bottom';
  type: string;
  color: string;
  colorHex: string;
  imageUrl: string;
  warmth: number;
  formality: number;
}

interface ApiOutfit {
  id: string;
  userId: string;
  topId: string;
  bottomId: string;
  weather: 'hot' | 'warm' | 'cool' | 'cold';
  mood: 'casual' | 'business' | 'sport' | 'evening';
  liked: boolean | null;
  createdAt: string;
  top: ApiClothingItem;
  bottom: ApiClothingItem;
}

function mapApiToMockClothing(item: ApiClothingItem): MockClothingItem {
  return {
    id: item.id,
    userId: item.userId,
    category: item.category,
    type: item.type as MockClothingItem['type'],
    color: item.color,
    colorHex: item.colorHex,
    imageUrl: item.imageUrl,
    tags: [item.type, item.color],
    warmth: item.warmth,
    formality: item.formality
  };
}

function mapApiToMockOutfit(outfit: ApiOutfit): MockOutfit {
  return {
    id: outfit.id,
    userId: outfit.userId,
    top: mapApiToMockClothing(outfit.top),
    bottom: mapApiToMockClothing(outfit.bottom),
    weather: outfit.weather,
    mood: outfit.mood,
    liked: outfit.liked,
    createdAt: new Date(outfit.createdAt)
  };
}

function ThemeToggle({ floating = false }: { floating?: boolean }) {
  const { theme, toggleTheme } = useTheme();
  
  if (floating) {
    return (
      <Button
        variant="ghost"
        size="icon"
        style={{ position: 'fixed', top: '1rem', right: '1rem', zIndex: 9999 }}
        onClick={toggleTheme}
        data-testid="button-theme-toggle"
      >
        {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
      </Button>
    );
  }
  
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      data-testid="button-theme-toggle"
    >
      {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </Button>
  );
}

function AppContent() {
  const { user, isAuthenticated, login, register, logout } = useAuth();
  const { toast } = useToast();
  const { t } = useLanguage();
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [currentOutfit, setCurrentOutfit] = useState<MockOutfit | null>(null);
  const [deletingItemId, setDeletingItemId] = useState<string | null>(null);

  const getErrorMessage = (error: Error): string => {
    const msg = error.message.toLowerCase();
    if (msg.includes('413') || msg.includes('too large')) {
      return t('imageTooLarge');
    }
    if (msg.includes('network') || msg.includes('fetch')) {
      return t('networkError');
    }
    if (msg.includes('500') || msg.includes('server')) {
      return t('serverError');
    }
    return t('errorOccurred');
  };

  // Fetch wardrobe items
  const { data: wardrobeData = [], refetch: refetchWardrobe } = useQuery<ApiClothingItem[]>({
    queryKey: ['/api/wardrobe'],
    enabled: isAuthenticated
  });
  const wardrobeItems = wardrobeData.map(mapApiToMockClothing);

  // Fetch outfits
  const { data: outfitsData = [], refetch: refetchOutfits } = useQuery<ApiOutfit[]>({
    queryKey: ['/api/outfits'],
    enabled: isAuthenticated
  });
  const outfits = outfitsData.map(mapApiToMockOutfit);

  // Add clothing mutation
  const addClothingMutation = useMutation({
    mutationFn: async (item: { category: string; type: string; color: string; colorHex: string; imageUrl: string; warmth: number; formality: number }) => {
      const response = await apiRequest('POST', '/api/wardrobe', item);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/wardrobe'] });
      toast({ title: t('success'), description: t('itemAdded') });
    },
    onError: (error: Error) => {
      toast({ title: t('error'), description: getErrorMessage(error), variant: 'destructive' });
    }
  });

  // Delete clothing mutation
  const deleteClothingMutation = useMutation({
    mutationFn: async (id: string) => {
      setDeletingItemId(id);
      await apiRequest('DELETE', `/api/wardrobe/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/wardrobe'] });
      toast({ title: t('success'), description: t('itemDeleted') });
      setDeletingItemId(null);
    },
    onError: (error: Error) => {
      toast({ title: t('error'), description: getErrorMessage(error), variant: 'destructive' });
      setDeletingItemId(null);
    }
  });

  // Create outfit mutation
  const createOutfitMutation = useMutation({
    mutationFn: async (outfit: { topId: string; bottomId: string; weather: string; mood: string }) => {
      const response = await apiRequest('POST', '/api/outfits', outfit);
      return response.json();
    },
    onSuccess: (data: ApiOutfit) => {
      queryClient.invalidateQueries({ queryKey: ['/api/outfits'] });
      setCurrentOutfit(mapApiToMockOutfit(data));
      setCurrentPage('outfit');
      toast({ title: t('success'), description: t('outfitCreated') });
    },
    onError: (error: Error) => {
      toast({ title: t('error'), description: getErrorMessage(error), variant: 'destructive' });
    }
  });

  // Like outfit mutation
  const likeOutfitMutation = useMutation({
    mutationFn: async ({ id, liked }: { id: string; liked: boolean }) => {
      const response = await apiRequest('PATCH', `/api/outfits/${id}/like`, { liked });
      return response.json();
    },
    onSuccess: (data: ApiOutfit) => {
      queryClient.invalidateQueries({ queryKey: ['/api/outfits'] });
      setCurrentOutfit(mapApiToMockOutfit(data));
      toast({ title: t('success'), description: t('addedToFavorites') });
    },
    onError: (error: Error) => {
      toast({ title: t('error'), description: getErrorMessage(error), variant: 'destructive' });
    }
  });

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'generate') {
      setCurrentPage('generate');
    } else {
      setCurrentPage(tab as Page);
    }
  };

  const handleGenerateOutfit = (settings: { mood: 'casual' | 'business' | 'sport' | 'evening'; weather: 'hot' | 'warm' | 'cool' | 'cold'; colors: string[] }) => {
    const tops = wardrobeItems.filter(i => i.category === 'top');
    const bottoms = wardrobeItems.filter(i => i.category === 'bottom');
    
    if (tops.length === 0 || bottoms.length === 0) {
      toast({
        title: t('notEnoughItems'),
        description: t('addTopAndBottom'),
        variant: 'destructive'
      });
      return;
    }

    // Simple matching: filter by preferred colors if any, then pick random
    let matchingTops = tops;
    let matchingBottoms = bottoms;
    
    if (settings.colors.length > 0) {
      const colorMatchTops = tops.filter(t => settings.colors.includes(t.color));
      const colorMatchBottoms = bottoms.filter(b => settings.colors.includes(b.color));
      if (colorMatchTops.length > 0) matchingTops = colorMatchTops;
      if (colorMatchBottoms.length > 0) matchingBottoms = colorMatchBottoms;
    }

    const randomTop = matchingTops[Math.floor(Math.random() * matchingTops.length)];
    const randomBottom = matchingBottoms[Math.floor(Math.random() * matchingBottoms.length)];
    
    createOutfitMutation.mutate({
      topId: randomTop.id,
      bottomId: randomBottom.id,
      weather: settings.weather,
      mood: settings.mood
    });
  };

  const handleLikeOutfit = () => {
    if (currentOutfit) {
      likeOutfitMutation.mutate({ id: currentOutfit.id, liked: true });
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

  const handleReplaceItem = (type: 'top' | 'bottom', item: MockClothingItem) => {
    if (currentOutfit) {
      const updatedOutfit = {
        ...currentOutfit,
        [type]: item
      };
      setCurrentOutfit(updatedOutfit);
    }
  };

  const handleAddItem = (item: Omit<MockClothingItem, 'id' | 'userId' | 'tags' | 'colorHex'> & { imageUrl: string }) => {
    const colorData = colorOptions.find(c => c.name === item.color);
    addClothingMutation.mutate({
      category: item.category,
      type: item.type,
      color: item.color,
      colorHex: colorData?.hex || '#888888',
      imageUrl: item.imageUrl,
      warmth: item.warmth,
      formality: item.formality
    });
  };

  const handleDeleteItem = (id: string) => {
    deleteClothingMutation.mutate(id);
  };

  if (!isAuthenticated) {
    return (
      <>
        <ThemeToggle floating />
        <LoginPage
          onLogin={async (email, password) => {
            try {
              await login(email, password);
              toast({
                title: t('welcomeBackToast'),
                description: t('signedInSuccess')
              });
            } catch (error: any) {
              toast({
                title: t('loginFailed'),
                description: t('invalidCredentials'),
                variant: 'destructive'
              });
            }
          }}
          onRegister={async (email, password, gender) => {
            try {
              await register(email, password, gender);
              toast({
                title: t('accountCreated'),
                description: t('welcomeToStyleMix')
              });
            } catch (error: any) {
              toast({
                title: t('registrationFailed'),
                description: t('couldNotCreateAccount'),
                variant: 'destructive'
              });
            }
          }}
        />
      </>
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
              setCurrentPage('favorites');
            }}
          />
        );
      case 'wardrobe':
        return (
          <WardrobePage
            items={wardrobeItems}
            onAddItem={handleAddItem}
            onDeleteItem={handleDeleteItem}
            isAddingItem={addClothingMutation.isPending}
            deletingItemId={deletingItemId}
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
            isGenerating={createOutfitMutation.isPending}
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
            isLiking={likeOutfitMutation.isPending}
            isGenerating={createOutfitMutation.isPending}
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
      case 'favorites':
        return (
          <FavoritesPage
            outfits={outfits}
            onBack={() => {
              setCurrentPage('dashboard');
              setActiveTab('dashboard');
            }}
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
            onLogout={async () => {
              await logout();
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
      {currentPage !== 'outfit' && (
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
          <LanguageProvider>
            <AuthProvider>
              <AppContent />
              <Toaster />
            </AuthProvider>
          </LanguageProvider>
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
