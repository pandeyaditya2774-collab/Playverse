export interface Game {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  rating: number;
  players: number;
  icon: string;
  color: string;
  gradient: string;
  featured?: boolean;
  trending?: boolean;
  newRelease?: boolean;
  tags: string[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
  color: string;
  description: string;
}

export const categories: Category[] = [
  { id: 'arcade', name: 'Arcade', icon: '👾', count: 10, color: '#8B5CF6', description: 'Classic arcade-style games' },
  { id: 'puzzle', name: 'Puzzle', icon: '🧩', count: 10, color: '#3B82F6', description: 'Brain-teasing challenges' },
  { id: 'racing', name: 'Racing & Sports', icon: '🏎️', count: 5, color: '#10B981', description: 'Fast-paced action' },
  { id: 'strategy', name: 'Strategy & Casual', icon: '♟️', count: 10, color: '#F59E0B', description: 'Think and plan ahead' },
];

export const games: Game[] = [
  // ARCADE (10)
  { id: '1', slug: 'snake', title: 'Snake Classic', description: 'Guide the snake to eat food and grow longer without hitting walls or yourself.', category: 'arcade', rating: 4.8, players: 45200, icon: '🐍', color: '#10B981', gradient: 'from-emerald-500/20 to-green-900/20', featured: true, trending: true, tags: ['classic', 'retro', 'snake'] },
  { id: '2', slug: 'flappy', title: 'Flappy Flyer', description: 'Tap to fly through pipes in this addictive one-button game.', category: 'arcade', rating: 4.6, players: 38900, icon: '🐦', color: '#F59E0B', gradient: 'from-amber-500/20 to-yellow-900/20', featured: true, trending: true, tags: ['casual', 'one-button'] },
  { id: '3', slug: 'brick-breaker', title: 'Brick Breaker', description: 'Break all the bricks with your paddle and ball. Classic arcade action!', category: 'arcade', rating: 4.7, players: 32100, icon: '🧱', color: '#EF4444', gradient: 'from-red-500/20 to-red-900/20', featured: true, tags: ['classic', 'retro'] },
  { id: '4', slug: 'pong', title: 'Pong', description: 'The original arcade classic. Play against the computer in this timeless game.', category: 'arcade', rating: 4.5, players: 28400, icon: '🏓', color: '#6366F1', gradient: 'from-indigo-500/20 to-indigo-900/20', tags: ['classic', 'retro', '2-player'] },
  { id: '5', slug: 'space-shooter', title: 'Space Shooter', description: 'Defend Earth from alien invaders in this fast-paced space shooter.', category: 'arcade', rating: 4.9, players: 52300, icon: '🚀', color: '#8B5CF6', gradient: 'from-purple-500/20 to-purple-900/20', featured: true, trending: true, tags: ['shooter', 'space'] },
  { id: '6', slug: 'whack-a-mole', title: 'Whack-a-Mole', description: 'Whack the moles as they pop up! Test your reflexes.', category: 'arcade', rating: 4.4, players: 21600, icon: '🔨', color: '#92400E', gradient: 'from-amber-800/20 to-amber-950/20', newRelease: true, tags: ['reflex', 'casual'] },
  { id: '7', slug: 'bubble-shooter', title: 'Bubble Shooter', description: 'Match and pop colored bubbles to clear the board.', category: 'arcade', rating: 4.6, players: 34500, icon: '🫧', color: '#06B6D4', gradient: 'from-cyan-500/20 to-cyan-900/20', trending: true, tags: ['puzzle', 'matching'] },
  { id: '8', slug: 'fruit-slice', title: 'Fruit Slice', description: 'Slice flying fruits with your blade. Avoid the bombs!', category: 'arcade', rating: 4.7, players: 41200, icon: '🍉', color: '#22C55E', gradient: 'from-green-500/20 to-green-900/20', featured: true, tags: ['action', 'reflex'] },
  { id: '9', slug: 'jumper', title: 'Sky Jumper', description: 'Jump from platform to platform. How high can you go?', category: 'arcade', rating: 4.5, players: 27800, icon: '🦘', color: '#EC4899', gradient: 'from-pink-500/20 to-pink-900/20', tags: ['platformer', 'endless'] },
  { id: '10', slug: 'endless-runner', title: 'Endless Runner', description: 'Run, jump and dodge obstacles in this endless runner challenge.', category: 'arcade', rating: 4.6, players: 36700, icon: '🏃', color: '#F97316', gradient: 'from-orange-500/20 to-orange-900/20', trending: true, tags: ['endless', 'runner'] },
  // PUZZLE (10)
  { id: '11', slug: '2048', title: '2048', description: 'Slide tiles and merge numbers to reach 2048. Addictive math puzzle!', category: 'puzzle', rating: 4.9, players: 67800, icon: '🔢', color: '#F59E0B', gradient: 'from-amber-500/20 to-amber-900/20', featured: true, trending: true, tags: ['math', 'sliding'] },
  { id: '12', slug: 'sudoku', title: 'Sudoku', description: 'Fill the 9x9 grid so every row, column and box contains 1-9.', category: 'puzzle', rating: 4.8, players: 43200, icon: '📊', color: '#3B82F6', gradient: 'from-blue-500/20 to-blue-900/20', tags: ['numbers', 'logic'] },
  { id: '13', slug: 'minesweeper', title: 'Minesweeper', description: 'Clear the board without detonating any mines. Classic logic puzzle.', category: 'puzzle', rating: 4.7, players: 38900, icon: '💣', color: '#6B7280', gradient: 'from-gray-500/20 to-gray-900/20', tags: ['logic', 'classic'] },
  { id: '14', slug: 'memory-match', title: 'Memory Match', description: 'Flip cards and find matching pairs. Train your memory!', category: 'puzzle', rating: 4.5, players: 29400, icon: '🃏', color: '#A855F7', gradient: 'from-purple-500/20 to-purple-900/20', tags: ['memory', 'matching'] },
  { id: '15', slug: 'tic-tac-toe', title: 'Tic Tac Toe', description: 'The classic X and O game. Play against a friend or the computer.', category: 'puzzle', rating: 4.3, players: 22100, icon: '❌', color: '#EF4444', gradient: 'from-red-500/20 to-red-900/20', tags: ['classic', '2-player'] },
  { id: '16', slug: 'connect-four', title: 'Connect Four', description: 'Drop discs to connect four in a row. Strategy meets fun!', category: 'puzzle', rating: 4.6, players: 31500, icon: '🔴', color: '#DC2626', gradient: 'from-red-600/20 to-red-950/20', tags: ['strategy', '2-player'] },
  { id: '17', slug: 'word-guess', title: 'Word Guess', description: 'Guess the hidden word letter by letter. A word puzzle challenge!', category: 'puzzle', rating: 4.7, players: 35600, icon: '📝', color: '#0EA5E9', gradient: 'from-sky-500/20 to-sky-900/20', trending: true, tags: ['words', 'vocabulary'] },
  { id: '18', slug: 'hangman', title: 'Hangman', description: 'Guess the word before the hangman is complete!', category: 'puzzle', rating: 4.4, players: 19800, icon: '💀', color: '#7C3AED', gradient: 'from-violet-500/20 to-violet-900/20', tags: ['words', 'classic'] },
  { id: '19', slug: 'sliding-puzzle', title: 'Sliding Puzzle', description: 'Slide tiles to arrange them in order. A timeless brain teaser.', category: 'puzzle', rating: 4.3, players: 15400, icon: '🧩', color: '#14B8A6', gradient: 'from-teal-500/20 to-teal-900/20', tags: ['sliding', 'classic'] },
  { id: '20', slug: 'lights-out', title: 'Lights Out', description: 'Toggle lights to turn them all off. Simple rules, tricky solutions!', category: 'puzzle', rating: 4.5, players: 18200, icon: '💡', color: '#EAB308', gradient: 'from-yellow-500/20 to-yellow-900/20', tags: ['logic', 'grid'] },
  // RACING & SPORTS (5)
  { id: '21', slug: 'mini-racing', title: 'Mini Car Racing', description: 'Race through traffic and dodge obstacles on the highway.', category: 'racing', rating: 4.7, players: 44100, icon: '🏎️', color: '#EF4444', gradient: 'from-red-500/20 to-red-900/20', featured: true, trending: true, tags: ['racing', 'dodge'] },
  { id: '22', slug: 'traffic-racer', title: 'Traffic Racer', description: 'Navigate busy highways at high speed. How far can you go?', category: 'racing', rating: 4.6, players: 37800, icon: '🚗', color: '#2563EB', gradient: 'from-blue-600/20 to-blue-950/20', tags: ['racing', 'endless'] },
  { id: '23', slug: 'mini-golf', title: 'Mini Golf', description: 'Putt your way through challenging holes in this mini golf game.', category: 'racing', rating: 4.4, players: 16500, icon: '⛳', color: '#16A34A', gradient: 'from-green-600/20 to-green-950/20', tags: ['sports', 'precision'] },
  { id: '24', slug: 'basketball', title: 'Basketball Shots', description: 'Shoot hoops with perfect timing and angle. Swish!', category: 'racing', rating: 4.5, players: 25300, icon: '🏀', color: '#EA580C', gradient: 'from-orange-600/20 to-orange-950/20', tags: ['sports', 'aim'] },
  { id: '25', slug: 'penalty', title: 'Penalty Shootout', description: 'Take penalty kicks and score goals against the goalkeeper.', category: 'racing', rating: 4.6, players: 29700, icon: '⚽', color: '#059669', gradient: 'from-emerald-600/20 to-emerald-950/20', tags: ['sports', 'soccer'] },
  // STRATEGY & CASUAL (10)
  { id: '26', slug: 'chess', title: 'Chess', description: 'Play the timeless game of chess against the computer.', category: 'strategy', rating: 4.9, players: 51200, icon: '♟️', color: '#1E293B', gradient: 'from-slate-500/20 to-slate-900/20', featured: true, tags: ['board', 'strategy'] },
  { id: '27', slug: 'checkers', title: 'Checkers', description: 'Jump and capture your opponent\'s pieces in this classic board game.', category: 'strategy', rating: 4.5, players: 22400, icon: '⚫', color: '#B91C1C', gradient: 'from-red-700/20 to-red-950/20', tags: ['board', 'classic'] },
  { id: '28', slug: 'rock-paper-scissors', title: 'Rock Paper Scissors', description: 'The ultimate hand game. Best of five rounds!', category: 'strategy', rating: 4.2, players: 18900, icon: '✊', color: '#7C3AED', gradient: 'from-violet-600/20 to-violet-950/20', tags: ['casual', 'quick'] },
  { id: '29', slug: 'simon', title: 'Simon Memory', description: 'Remember and repeat the sequence. How long can you last?', category: 'strategy', rating: 4.7, players: 33100, icon: '🎵', color: '#8B5CF6', gradient: 'from-purple-600/20 to-purple-950/20', trending: true, tags: ['memory', 'sequence'] },
  { id: '30', slug: 'tower-defense', title: 'Tower Defense Mini', description: 'Place towers to defend against waves of enemies.', category: 'strategy', rating: 4.8, players: 41600, icon: '🏰', color: '#0891B2', gradient: 'from-cyan-600/20 to-cyan-950/20', featured: true, tags: ['strategy', 'defense'] },
  { id: '31', slug: 'solitaire', title: 'Solitaire', description: 'The classic card game. Clear the board by moving cards to foundations.', category: 'strategy', rating: 4.6, players: 38400, icon: '🂡', color: '#15803D', gradient: 'from-green-700/20 to-green-950/20', tags: ['cards', 'classic'] },
  { id: '32', slug: 'match-3', title: 'Match-3 Puzzle', description: 'Swap gems to match three or more. Colorful and addictive!', category: 'strategy', rating: 4.7, players: 47300, icon: '💎', color: '#DB2777', gradient: 'from-pink-600/20 to-pink-950/20', trending: true, tags: ['matching', 'gems'] },
  { id: '33', slug: 'card-flip', title: 'Card Flip Challenge', description: 'Flip cards and match pairs before time runs out!', category: 'strategy', rating: 4.4, players: 20100, icon: '🎴', color: '#9333EA', gradient: 'from-purple-700/20 to-purple-950/20', tags: ['memory', 'timed'] },
  { id: '34', slug: 'reaction-speed', title: 'Reaction Speed Test', description: 'Test your reflexes! Click as fast as you can when the screen changes.', category: 'strategy', rating: 4.5, players: 26800, icon: '⚡', color: '#FBBF24', gradient: 'from-yellow-500/20 to-yellow-900/20', tags: ['reflex', 'quick'] },
  { id: '35', slug: 'typing-speed', title: 'Typing Speed Challenge', description: 'Type words as fast as you can. How many WPM can you achieve?', category: 'strategy', rating: 4.6, players: 31400, icon: '⌨️', color: '#64748B', gradient: 'from-slate-500/20 to-slate-900/20', tags: ['typing', 'skill'] },
];

export const getGamesByCategory = (categoryId: string) => games.filter(g => g.category === categoryId);
export const getFeaturedGames = () => games.filter(g => g.featured);
export const getTrendingGames = () => games.filter(g => g.trending);
export const getNewReleases = () => games.filter(g => g.newRelease);
export const getGameBySlug = (slug: string) => games.find(g => g.slug === slug);
