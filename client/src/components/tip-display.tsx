import { Button } from "@/components/ui/button";
import { Heart, Share, Check } from "lucide-react";
import { CATEGORY_CONFIG, type Category } from "@/lib/tip-data";
import type { Tip } from "@shared/schema";

interface TipDisplayProps {
  tip: Tip | null;
  onSaveFavorite: () => void;
  onShare: () => void;
  onMarkImplemented: () => void;
  isFavorite: boolean;
}

export default function TipDisplay({ 
  tip, 
  onSaveFavorite, 
  onShare, 
  onMarkImplemented, 
  isFavorite 
}: TipDisplayProps) {
  if (!tip) {
    return (
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200" data-testid="tip-container-empty">
        <div className="text-gray-600">
          <p className="text-lg" data-testid="initial-message">Ready to boost your productivity? 🚀</p>
          <p className="text-sm mt-2">Click the robot above to get started!</p>
        </div>
      </div>
    );
  }

  const config = CATEGORY_CONFIG[tip.category as Category];

  return (
    <>
      <div className="animate-fade-in bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200" data-testid="tip-container">
        <div className="text-left">
          <div className="flex items-center justify-between mb-3">
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${config?.colors || 'bg-gray-50 border-gray-200 text-gray-800'}`}>
              <span className="mr-1">{config?.emoji || '💡'}</span>
              {config?.name || tip.category}
            </span>
          </div>
          <p className="text-lg text-gray-800 leading-relaxed font-medium" data-testid="tip-content">
            "{tip.content}"
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap justify-center gap-3" data-testid="tip-actions">
        <Button
          onClick={onSaveFavorite}
          variant="outline"
          size="sm"
          className={`inline-flex items-center ${isFavorite ? 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100' : 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100'}`}
          data-testid="button-save-favorite"
        >
          <Heart className={`w-4 h-4 mr-2 ${isFavorite ? 'fill-current' : ''}`} />
          {isFavorite ? 'Saved' : 'Save Favorite'}
        </Button>
        <Button
          onClick={onShare}
          variant="outline"
          size="sm"
          className="inline-flex items-center bg-green-50 text-green-600 border-green-200 hover:bg-green-100"
          data-testid="button-share"
        >
          <Share className="w-4 h-4 mr-2" />
          Share
        </Button>
        <Button
          onClick={onMarkImplemented}
          variant="outline"
          size="sm"
          className="inline-flex items-center bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100"
          data-testid="button-mark-done"
        >
          <Check className="w-4 h-4 mr-2" />
          Mark as Done
        </Button>
      </div>
    </>
  );
}
