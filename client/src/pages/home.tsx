import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Settings } from "lucide-react";
import ProductivityBot from "../components/productivity-bot";
import TipDisplay from "../components/tip-display";
import ProgressSidebar from "../components/progress-sidebar";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { CATEGORY_CONFIG, getTimeAgo, type Category } from "@/lib/tip-data";
import type { Tip, UserProgress, Favorite } from "@shared/schema";

interface RecentTip {
  id: string;
  content: string;
  category: string;
  timestamp: string;
  isFavorite?: boolean;
}

export default function Home() {
  const [currentTip, setCurrentTip] = useState<Tip | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [recentTips, setRecentTips] = useState<RecentTip[]>([]);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Load recent tips from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('recentTips');
    if (stored) {
      setRecentTips(JSON.parse(stored));
    }
  }, []);

  // Queries
  const { data: tips = [], isLoading: tipsLoading } = useQuery<Tip[]>({
    queryKey: ['/api/tips'],
  });

  const { data: progress } = useQuery<UserProgress>({
    queryKey: ['/api/progress'],
  });

  const { data: favorites = [] } = useQuery<Favorite[]>({
    queryKey: ['/api/favorites'],
  });

  // Mutations
  const updateProgressMutation = useMutation({
    mutationFn: async (update: Partial<UserProgress>) => {
      const res = await apiRequest('PATCH', '/api/progress', update);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/progress'] });
    },
  });

  const addFavoriteMutation = useMutation({
    mutationFn: async (tipId: string) => {
      const res = await apiRequest('POST', '/api/favorites', { tipId });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/favorites'] });
      toast({ title: "Added to favorites!", description: "Tip saved successfully." });
    },
  });

  const removeFavoriteMutation = useMutation({
    mutationFn: async (tipId: string) => {
      const res = await apiRequest('DELETE', `/api/favorites/${tipId}`);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/favorites'] });
      toast({ title: "Removed from favorites", description: "Tip removed successfully." });
    },
  });

  // Generate random tip
  const generateTip = () => {
    if (!tips.length) return;

    let availableTips = tips;
    
    // Filter by category if selected
    if (selectedCategory && selectedCategory !== "all") {
      availableTips = tips.filter(tip => tip.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery) {
      availableTips = availableTips.filter(tip => 
        tip.content.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (availableTips.length === 0) {
      toast({ 
        title: "No tips found", 
        description: "Try adjusting your search or category filter.",
        variant: "destructive"
      });
      return;
    }

    const randomTip = availableTips[Math.floor(Math.random() * availableTips.length)];
    setCurrentTip(randomTip);

    // Add to recent tips
    const newRecentTip: RecentTip = {
      id: randomTip.id,
      content: randomTip.content,
      category: randomTip.category,
      timestamp: new Date().toISOString(),
    };

    const updatedRecent = [newRecentTip, ...recentTips.filter(t => t.id !== randomTip.id)].slice(0, 10);
    setRecentTips(updatedRecent);
    localStorage.setItem('recentTips', JSON.stringify(updatedRecent));

    // Update progress
    updateProgressMutation.mutate({
      tipsRead: (progress?.tipsRead || 0) + 1
    });
  };

  // Check if tip is favorited
  const isFavorite = (tipId: string) => {
    return favorites.some(fav => fav.tipId === tipId);
  };

  // Toggle favorite
  const toggleFavorite = (tipId: string) => {
    if (isFavorite(tipId)) {
      removeFavoriteMutation.mutate(tipId);
    } else {
      addFavoriteMutation.mutate(tipId);
    }
  };

  // Mark as implemented
  const markAsImplemented = () => {
    if (!currentTip) return;
    
    updateProgressMutation.mutate({
      implemented: (progress?.implemented || 0) + 1
    });
    
    toast({ 
      title: "Great job!", 
      description: "Keep up the productive momentum!" 
    });
  };

  // Share tip
  const shareTip = () => {
    if (!currentTip) return;
    
    if (navigator.share) {
      navigator.share({
        title: 'Productivity Tip',
        text: currentTip.content,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(currentTip.content);
      toast({ title: "Copied to clipboard!", description: "Share this tip with others." });
    }
  };

  // Filter tips by category for sidebar
  const getCategoryCount = (category: Category) => {
    return tips.filter(tip => tip.category === category).length;
  };

  // Get favorite tips with full data
  const favoriteTips = favorites.map(fav => {
    const tip = tips.find(t => t.id === fav.tipId);
    return tip ? { ...tip, favoriteId: fav.id } : null;
  }).filter((tip): tip is (Tip & { favoriteId: string }) => tip !== null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 gradient-primary rounded-full flex items-center justify-center">
                <span className="text-white text-xl">🤖</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900" data-testid="app-title">Productivity Bot</h1>
                <p className="text-xs text-gray-500" data-testid="streak-display">
                  {progress?.streak || 0}-day streak!
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="hidden sm:flex items-center space-x-4 text-sm text-gray-600">
                <span data-testid="tips-read-count">{progress?.tipsRead || 0} tips read</span>
                <span data-testid="favorites-count">{favorites.length} favorites</span>
              </div>
              <Button variant="ghost" size="sm" data-testid="button-settings">
                <Settings className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            
            {/* Hero Section with Interactive Bot */}
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
              <div className="mb-6">
                <ProductivityBot onClick={generateTip} isLoading={tipsLoading} />
                <h2 className="text-2xl font-bold text-gray-900 mt-4 mb-2" data-testid="bot-title">
                  Your Productivity Assistant
                </h2>
                <p className="text-gray-600" data-testid="bot-description">
                  Click the bot to get a personalized productivity tip!
                </p>
              </div>

              <TipDisplay 
                tip={currentTip}
                onSaveFavorite={() => currentTip && toggleFavorite(currentTip.id)}
                onShare={shareTip}
                onMarkImplemented={markAsImplemented}
                isFavorite={currentTip ? isFavorite(currentTip.id) : false}
              />
            </div>

            {/* Search and Filter */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4" data-testid="search-title">
                Find Specific Tips
              </h3>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <Input
                    type="text"
                    placeholder="Search tips..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    data-testid="input-search"
                  />
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-full sm:w-48" data-testid="select-category">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {Object.entries(CATEGORY_CONFIG).map(([key, config]) => (
                      <SelectItem key={key} value={key}>
                        {config.emoji} {config.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Recent Tips History */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4" data-testid="recent-tips-title">
                Recent Tips
              </h3>
              <div className="space-y-3" data-testid="recent-tips-list">
                {recentTips.length === 0 ? (
                  <div className="text-center py-4">
                    <p className="text-gray-500 text-sm" data-testid="empty-recent-tips">
                      No recent tips yet. Click the bot to get started!
                    </p>
                  </div>
                ) : (
                  recentTips.map(tip => {
                    const config = CATEGORY_CONFIG[tip.category as Category];
                    return (
                      <div key={tip.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors" data-testid={`recent-tip-${tip.id}`}>
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-sm">{config?.emoji || '💡'}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-gray-900">{tip.content}</p>
                          <p className="text-xs text-gray-500 mt-1">{getTimeAgo(tip.timestamp)}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleFavorite(tip.id)}
                          className="text-gray-400 hover:text-red-500 transition-colors p-1"
                          data-testid={`button-favorite-${tip.id}`}
                        >
                          <svg className="w-4 h-4" fill={isFavorite(tip.id) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                          </svg>
                        </Button>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

          </div>

          {/* Sidebar */}
          <ProgressSidebar
            progress={progress}
            favoriteTips={favoriteTips}
            getCategoryCount={getCategoryCount}
            onCategorySelect={setSelectedCategory}
            onRemoveFavorite={toggleFavorite}
          />

        </div>
      </div>

      {/* Mobile Bottom Actions */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <div className="flex justify-around">
          <Button variant="ghost" className="flex flex-col items-center space-y-1 text-gray-600" data-testid="button-mobile-favorites">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
            </svg>
            <span className="text-xs">Favorites</span>
          </Button>
          <Button variant="ghost" className="flex flex-col items-center space-y-1 text-gray-600" data-testid="button-mobile-progress">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
            </svg>
            <span className="text-xs">Progress</span>
          </Button>
          <Button variant="ghost" className="flex flex-col items-center space-y-1 text-gray-600" data-testid="button-mobile-achievements">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
            </svg>
            <span className="text-xs">Achievements</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
