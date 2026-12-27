export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  points: number;
  unlocked: boolean;
  unlockedDate?: string;
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
}

export const achievements: Achievement[] = [
  {
    id: '1',
    title: 'First Steps',
    description: 'Play your first game on PlayVerse',
    icon: '🎮',
    points: 10,
    unlocked: true,
    unlockedDate: '2025-01-15',
    rarity: 'common',
  },
  {
    id: '2',
    title: 'Game Explorer',
    description: 'Try 5 different games',
    icon: '🗺️',
    points: 25,
    unlocked: true,
    unlockedDate: '2025-02-03',
    rarity: 'common',
  },
  {
    id: '3',
    title: 'Puzzle Master',
    description: 'Complete 50 puzzle levels',
    icon: '🧩',
    points: 50,
    unlocked: true,
    unlockedDate: '2025-03-12',
    rarity: 'uncommon',
  },
  {
    id: '4',
    title: 'Speed Demon',
    description: 'Win 10 racing games',
    icon: '⚡',
    points: 50,
    unlocked: true,
    unlockedDate: '2025-03-20',
    rarity: 'uncommon',
  },
  {
    id: '5',
    title: 'Social Butterfly',
    description: 'Add 10 friends to your list',
    icon: '🦋',
    points: 30,
    unlocked: true,
    unlockedDate: '2025-04-01',
    rarity: 'common',
  },
  {
    id: '6',
    title: 'High Scorer',
    description: 'Get a top 3 position on any leaderboard',
    icon: '🏆',
    points: 75,
    unlocked: true,
    unlockedDate: '2025-04-15',
    rarity: 'rare',
  },
  {
    id: '7',
    title: 'Marathon Gamer',
    description: 'Play for 100 hours total',
    icon: '⏰',
    points: 100,
    unlocked: false,
    rarity: 'rare',
  },
  {
    id: '8',
    title: 'Champion',
    description: 'Win 100 games across all categories',
    icon: '👑',
    points: 150,
    unlocked: false,
    rarity: 'epic',
  },
  {
    id: '9',
    title: 'Collector',
    description: 'Unlock 20 achievements',
    icon: '📦',
    points: 100,
    unlocked: false,
    rarity: 'epic',
  },
  {
    id: '10',
    title: 'Legend',
    description: 'Reach #1 on the global leaderboard',
    icon: '🌟',
    points: 500,
    unlocked: false,
    rarity: 'legendary',
  },
  {
    id: '11',
    title: 'Action Hero',
    description: 'Complete all action game campaigns',
    icon: '🦸',
    points: 200,
    unlocked: false,
    rarity: 'epic',
  },
  {
    id: '12',
    title: 'Perfect Score',
    description: 'Get a perfect score in any game',
    icon: '💯',
    points: 75,
    unlocked: false,
    rarity: 'rare',
  },
];

export const getUnlockedAchievements = () =>
  achievements.filter((a) => a.unlocked);

export const getLockedAchievements = () =>
  achievements.filter((a) => !a.unlocked);

export const getTotalPoints = () =>
  achievements.filter((a) => a.unlocked).reduce((sum, a) => sum + a.points, 0);

export const getMaxPoints = () =>
  achievements.reduce((sum, a) => sum + a.points, 0);
