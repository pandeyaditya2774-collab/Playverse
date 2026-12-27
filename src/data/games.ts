export interface Game {
  id: string;
  title: string;
  description: string;
  category: string;
  rating: number;
  players: number;
  thumbnail: string;
  color: string;
  icon: string;
  featured?: boolean;
  trending?: boolean;
  newRelease?: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
  color: string;
}

export const categories: Category[] = [
  { id: 'action', name: 'Action', icon: '⚔️', count: 24, color: '#ef4444' },
  { id: 'puzzle', name: 'Puzzle', icon: '🧩', count: 18, color: '#8b5cf6' },
  { id: 'racing', name: 'Racing', icon: '🏎️', count: 12, color: '#f59e0b' },
  { id: 'strategy', name: 'Strategy', icon: '♟️', count: 15, color: '#10b981' },
  { id: 'sports', name: 'Sports', icon: '⚽', count: 10, color: '#3b82f6' },
  { id: 'arcade', name: 'Arcade', icon: '👾', count: 20, color: '#ec4899' },
  { id: 'adventure', name: 'Adventure', icon: '🗺️', count: 16, color: '#06b6d4' },
  { id: 'card', name: 'Card & Board', icon: '🃏', count: 14, color: '#f97316' },
];

export const games: Game[] = [
  {
    id: '1',
    title: 'Space Invaders',
    description: 'Defend Earth from waves of alien invaders in this classic arcade shooter.',
    category: 'arcade',
    rating: 4.8,
    players: 15420,
    thumbnail: '',
    color: '#6366f1',
    icon: '🚀',
    featured: true,
    trending: true,
  },
  {
    id: '2',
    title: 'Dragon Quest',
    description: 'Embark on an epic adventure through mystical lands filled with dragons.',
    category: 'adventure',
    rating: 4.9,
    players: 23100,
    thumbnail: '',
    color: '#ef4444',
    icon: '🐉',
    featured: true,
    trending: true,
  },
  {
    id: '3',
    title: 'Speed Racer',
    description: 'Race through neon-lit tracks at breakneck speeds.',
    category: 'racing',
    rating: 4.6,
    players: 18700,
    thumbnail: '',
    color: '#f59e0b',
    icon: '🏁',
    featured: true,
    newRelease: true,
  },
  {
    id: '4',
    title: 'Chess Master',
    description: 'Challenge your mind with the timeless game of chess.',
    category: 'strategy',
    rating: 4.7,
    players: 31200,
    thumbnail: '',
    color: '#10b981',
    icon: '♟️',
    trending: true,
  },
  {
    id: '5',
    title: 'Puzzle Kingdom',
    description: 'Solve hundreds of brain-teasing puzzles in a magical kingdom.',
    category: 'puzzle',
    rating: 4.5,
    players: 12300,
    thumbnail: '',
    color: '#8b5cf6',
    icon: '🧩',
    newRelease: true,
  },
  {
    id: '6',
    title: 'Goal Strike',
    description: 'Score amazing goals and lead your team to victory.',
    category: 'sports',
    rating: 4.4,
    players: 9800,
    thumbnail: '',
    color: '#3b82f6',
    icon: '⚽',
  },
  {
    id: '7',
    title: 'Ninja Blade',
    description: 'Slash through enemies with swift ninja combat skills.',
    category: 'action',
    rating: 4.8,
    players: 21500,
    thumbnail: '',
    color: '#dc2626',
    icon: '⚔️',
    featured: true,
    trending: true,
  },
  {
    id: '8',
    title: 'Card Royale',
    description: 'Play exciting card games with players from around the world.',
    category: 'card',
    rating: 4.3,
    players: 8900,
    thumbnail: '',
    color: '#f97316',
    icon: '🃏',
  },
  {
    id: '9',
    title: 'Block Builder',
    description: 'Create amazing structures in this creative building game.',
    category: 'puzzle',
    rating: 4.6,
    players: 14200,
    thumbnail: '',
    color: '#7c3aed',
    icon: '🧱',
    newRelease: true,
  },
  {
    id: '10',
    title: 'Tank Wars',
    description: 'Command your tank in intense battlefield combat.',
    category: 'action',
    rating: 4.5,
    players: 16800,
    thumbnail: '',
    color: '#059669',
    icon: '🎯',
  },
  {
    id: '11',
    title: 'Drift King',
    description: 'Master the art of drifting on challenging mountain roads.',
    category: 'racing',
    rating: 4.7,
    players: 11400,
    thumbnail: '',
    color: '#e11d48',
    icon: '🏎️',
    trending: true,
  },
  {
    id: '12',
    title: 'Word Wizard',
    description: 'Expand your vocabulary with fun word challenges.',
    category: 'puzzle',
    rating: 4.2,
    players: 7600,
    thumbnail: '',
    color: '#0891b2',
    icon: '📝',
  },
  {
    id: '13',
    title: 'Kingdom Builder',
    description: 'Build and manage your own medieval kingdom.',
    category: 'strategy',
    rating: 4.8,
    players: 19300,
    thumbnail: '',
    color: '#65a30d',
    icon: '🏰',
    featured: true,
  },
  {
    id: '14',
    title: 'Basketball Pro',
    description: 'Shoot hoops and dominate the court.',
    category: 'sports',
    rating: 4.3,
    players: 6500,
    thumbnail: '',
    color: '#ea580c',
    icon: '🏀',
  },
  {
    id: '15',
    title: 'Pixel Runner',
    description: 'Run, jump, and slide through retro pixel worlds.',
    category: 'arcade',
    rating: 4.6,
    players: 13700,
    thumbnail: '',
    color: '#a855f7',
    icon: '👾',
    trending: true,
  },
  {
    id: '16',
    title: 'Ocean Explorer',
    description: 'Dive deep into the ocean and discover hidden treasures.',
    category: 'adventure',
    rating: 4.4,
    players: 10200,
    thumbnail: '',
    color: '#0284c7',
    icon: '🌊',
    newRelease: true,
  },
  {
    id: '17',
    title: 'Zombie Survival',
    description: 'Survive the zombie apocalypse with strategy and skill.',
    category: 'action',
    rating: 4.7,
    players: 25600,
    thumbnail: '',
    color: '#4a044e',
    icon: '🧟',
    trending: true,
  },
  {
    id: '18',
    title: 'Poker Night',
    description: 'Test your luck and skill at the virtual poker table.',
    category: 'card',
    rating: 4.5,
    players: 11800,
    thumbnail: '',
    color: '#b91c1c',
    icon: '🎰',
  },
  {
    id: '19',
    title: 'Sky Fighter',
    description: 'Take to the skies in epic aerial combat.',
    category: 'action',
    rating: 4.6,
    players: 17400,
    thumbnail: '',
    color: '#1d4ed8',
    icon: '✈️',
  },
  {
    id: '20',
    title: 'Gem Crush',
    description: 'Match and crush colorful gems in this addictive puzzle.',
    category: 'puzzle',
    rating: 4.8,
    players: 28900,
    thumbnail: '',
    color: '#db2777',
    icon: '💎',
    featured: true,
    trending: true,
  },
];

export const getGamesByCategory = (categoryId: string) =>
  games.filter((g) => g.category === categoryId);

export const getFeaturedGames = () =>
  games.filter((g) => g.featured);

export const getTrendingGames = () =>
  games.filter((g) => g.trending);

export const getNewReleases = () =>
  games.filter((g) => g.newRelease);
