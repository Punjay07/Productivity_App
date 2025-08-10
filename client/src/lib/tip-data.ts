export const CATEGORY_CONFIG = {
  'time-management': {
    name: 'Time Management',
    emoji: '⏰',
    colors: 'bg-blue-50 border-blue-200 text-blue-800'
  },
  'focus': {
    name: 'Focus & Concentration',
    emoji: '🎯',
    colors: 'bg-purple-50 border-purple-200 text-purple-800'
  },
  'habits': {
    name: 'Habit Building',
    emoji: '🔄',
    colors: 'bg-green-50 border-green-200 text-green-800'
  },
  'organization': {
    name: 'Organization',
    emoji: '📋',
    colors: 'bg-yellow-50 border-yellow-200 text-yellow-800'
  },
  'wellness': {
    name: 'Wellness & Balance',
    emoji: '🌱',
    colors: 'bg-pink-50 border-pink-200 text-pink-800'
  },
  'technology': {
    name: 'Technology & Tools',
    emoji: '💻',
    colors: 'bg-indigo-50 border-indigo-200 text-indigo-800'
  }
} as const;

export type Category = keyof typeof CATEGORY_CONFIG;

export const CATEGORIES = Object.keys(CATEGORY_CONFIG) as Category[];

export const ACHIEVEMENT_CONFIG = [
  {
    id: 'first-week',
    name: 'First Week',
    description: '7 day streak',
    icon: '🏆',
    requirement: { type: 'streak', value: 7 }
  },
  {
    id: 'focused',
    name: 'Focused',
    description: '10 focus tips',
    icon: '🎯',
    requirement: { type: 'category', category: 'focus', value: 10 }
  },
  {
    id: 'quick-start',
    name: 'Quick Start',
    description: '5 implemented',
    icon: '⚡',
    requirement: { type: 'implemented', value: 5 }
  },
  {
    id: 'superstar',
    name: 'Superstar',
    description: '50 tips read',
    icon: '🌟',
    requirement: { type: 'tipsRead', value: 50 }
  },
  {
    id: 'habit-master',
    name: 'Habit Master',
    description: '15 habit tips',
    icon: '🔄',
    requirement: { type: 'category', category: 'habits', value: 15 }
  },
  {
    id: 'organized',
    name: 'Organized',
    description: '10 organization tips',
    icon: '📋',
    requirement: { type: 'category', category: 'organization', value: 10 }
  }
];

export function getTimeAgo(timestamp: string | Date): string {
  const now = new Date();
  const time = new Date(timestamp);
  const diffInHours = Math.floor((now.getTime() - time.getTime()) / (1000 * 60 * 60));
  
  if (diffInHours < 1) return 'Just now';
  if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
  
  const diffInDays = Math.floor(diffInHours / 24);
  return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
}
