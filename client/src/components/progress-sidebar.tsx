import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { CATEGORY_CONFIG, ACHIEVEMENT_CONFIG, type Category } from "@/lib/tip-data";
import type { UserProgress, Tip } from "@shared/schema";

interface ProgressSidebarProps {
  progress?: UserProgress;
  favoriteTips: (Tip & { favoriteId: string })[];
  getCategoryCount: (category: Category) => number;
  onCategorySelect: (category: string) => void;
  onRemoveFavorite: (tipId: string) => void;
}

export default function ProgressSidebar({
  progress,
  favoriteTips,
  getCategoryCount,
  onCategorySelect,
  onRemoveFavorite,
}: ProgressSidebarProps) {
  const getProgressPercentage = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100);
  };

  // Check which achievements are unlocked
  const getUnlockedAchievements = () => {
    if (!progress) return [];
    
    return ACHIEVEMENT_CONFIG.filter(achievement => {
      switch (achievement.requirement.type) {
        case 'streak':
          return (progress.streak || 0) >= achievement.requirement.value;
        case 'tipsRead':
          return (progress.tipsRead || 0) >= achievement.requirement.value;
        case 'implemented':
          return (progress.implemented || 0) >= achievement.requirement.value;
        default:
          return false;
      }
    });
  };

  const unlockedAchievements = getUnlockedAchievements();

  return (
    <div className="lg:col-span-1 space-y-6">
      
      {/* Progress Stats */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4" data-testid="progress-title">Your Progress</h3>
        
        {/* Daily Streak */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Daily Streak</span>
            <span className="text-xl font-bold text-orange-600" data-testid="streak-value">
              {progress?.streak || 0} 🔥
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-orange-400 to-red-500 h-2 rounded-full transition-all duration-300" 
              style={{ width: `${getProgressPercentage(progress?.streak || 0, 7)}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">
            {7 - (progress?.streak || 0)} more days to reach your weekly goal!
          </p>
        </div>

        {/* Tips Read */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Tips Read</span>
            <span className="text-lg font-semibold text-blue-600" data-testid="tips-read-value">
              {progress?.tipsRead || 0}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-blue-400 to-blue-600 h-2 rounded-full transition-all duration-300" 
              style={{ width: `${getProgressPercentage(progress?.tipsRead || 0, 50)}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">
            {50 - (progress?.tipsRead || 0)} more to reach 50!
          </p>
        </div>

        {/* Implemented Tips */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Implemented</span>
            <span className="text-lg font-semibold text-green-600" data-testid="implemented-value">
              {progress?.implemented || 0}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full transition-all duration-300" 
              style={{ width: `${getProgressPercentage(progress?.implemented || 0, 25)}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">Great progress! Keep it up 💪</p>
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4" data-testid="achievements-title">Achievements</h3>
        <div className="grid grid-cols-2 gap-3">
          {ACHIEVEMENT_CONFIG.slice(0, 4).map(achievement => {
            const isUnlocked = unlockedAchievements.some(ua => ua.id === achievement.id);
            return (
              <div 
                key={achievement.id}
                className={`text-center p-3 rounded-lg border-2 ${
                  isUnlocked 
                    ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200' 
                    : 'bg-gray-100 border-dashed border-gray-300'
                }`}
                data-testid={`achievement-${achievement.id}`}
              >
                <div className={`text-2xl mb-1 ${isUnlocked ? '' : 'opacity-40'}`}>
                  {achievement.icon}
                </div>
                <p className={`text-xs font-medium ${isUnlocked ? 'text-gray-700' : 'text-gray-400'}`}>
                  {achievement.name}
                </p>
                <p className={`text-xs ${isUnlocked ? 'text-gray-500' : 'text-gray-400'}`}>
                  {achievement.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Favorite Tips */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900" data-testid="favorites-title">Favorites</h3>
          <span className="text-sm text-gray-500" data-testid="favorite-count">{favoriteTips.length}</span>
        </div>
        <div className="space-y-3" data-testid="favorite-tips-list">
          {favoriteTips.length === 0 ? (
            <div className="text-center py-4">
              <p className="text-gray-500 text-sm" data-testid="empty-favorites">
                No favorites yet. Heart some tips to save them here!
              </p>
            </div>
          ) : (
            favoriteTips.slice(0, 3).map(tip => {
              const config = CATEGORY_CONFIG[tip.category as Category];
              return (
                <div key={tip.id} className="p-3 bg-red-50 rounded-lg border border-red-100" data-testid={`favorite-tip-${tip.id}`}>
                  <p className="text-sm text-gray-700">{tip.content}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className={`text-xs px-2 py-1 rounded ${config?.colors || 'bg-gray-100 text-gray-800'}`}>
                      {config?.emoji} {config?.name || tip.category}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onRemoveFavorite(tip.id)}
                      className="text-red-400 hover:text-red-600 p-1"
                      data-testid={`button-remove-favorite-${tip.id}`}
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Categories Quick Access */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4" data-testid="categories-title">Categories</h3>
        <div className="space-y-2">
          {Object.entries(CATEGORY_CONFIG).map(([key, config]) => (
            <Button
              key={key}
              variant="ghost"
              onClick={() => onCategorySelect(key)}
              className="w-full flex items-center justify-between p-2 text-left rounded-lg hover:bg-gray-50 transition-colors group"
              data-testid={`button-category-${key}`}
            >
              <div className="flex items-center space-x-3">
                <span className="text-lg">{config.emoji}</span>
                <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                  {config.name}
                </span>
              </div>
              <span className="text-xs text-gray-400">{getCategoryCount(key as Category)}</span>
            </Button>
          ))}
        </div>
      </div>

    </div>
  );
}
