export interface LeaderboardEntry {
  rank: number;
  name: string;
  avatar: string;
  score: number;
  gamesPlayed: number;
  winRate: number;
  level: number;
  trend: 'up' | 'down' | 'same';
}

export const leaderboardData: LeaderboardEntry[] = [
  { rank: 1, name: 'DragonSlayer99', avatar: '🐉', score: 98500, gamesPlayed: 342, winRate: 89, level: 52, trend: 'same' },
  { rank: 2, name: 'PixelQueen', avatar: '👑', score: 94200, gamesPlayed: 298, winRate: 86, level: 49, trend: 'up' },
  { rank: 3, name: 'SpeedKing', avatar: '⚡', score: 91800, gamesPlayed: 415, winRate: 82, level: 47, trend: 'down' },
  { rank: 4, name: 'MysticWolf', avatar: '🐺', score: 87600, gamesPlayed: 267, winRate: 84, level: 45, trend: 'up' },
  { rank: 5, name: 'NeonBlade', avatar: '🗡️', score: 84300, gamesPlayed: 310, winRate: 80, level: 43, trend: 'up' },
  { rank: 6, name: 'CosmicRay', avatar: '🌌', score: 81900, gamesPlayed: 289, winRate: 79, level: 42, trend: 'down' },
  { rank: 7, name: 'ThunderBolt', avatar: '🌩️', score: 79400, gamesPlayed: 356, winRate: 77, level: 40, trend: 'same' },
  { rank: 8, name: 'ShadowFox', avatar: '🦊', score: 76800, gamesPlayed: 234, winRate: 81, level: 39, trend: 'up' },
  { rank: 9, name: 'IcePhoenix', avatar: '🧊', score: 74100, gamesPlayed: 278, winRate: 76, level: 38, trend: 'down' },
  { rank: 10, name: 'FireStorm', avatar: '🔥', score: 71500, gamesPlayed: 301, winRate: 75, level: 37, trend: 'up' },
  { rank: 11, name: 'StarGazer', avatar: '⭐', score: 69200, gamesPlayed: 245, winRate: 74, level: 36, trend: 'same' },
  { rank: 12, name: 'MoonWalker', avatar: '🌙', score: 67800, gamesPlayed: 267, winRate: 73, level: 35, trend: 'down' },
  { rank: 13, name: 'CyberNinja', avatar: '🥷', score: 65400, gamesPlayed: 289, winRate: 72, level: 34, trend: 'up' },
  { rank: 14, name: 'AquaMarine', avatar: '💧', score: 63100, gamesPlayed: 223, winRate: 71, level: 33, trend: 'same' },
  { rank: 15, name: 'GoldenEagle', avatar: '🦅', score: 61800, gamesPlayed: 312, winRate: 70, level: 32, trend: 'down' },
  { rank: 16, name: 'CrystalMage', avatar: '💎', score: 59500, gamesPlayed: 198, winRate: 72, level: 31, trend: 'up' },
  { rank: 17, name: 'DarkKnight', avatar: '🖤', score: 57200, gamesPlayed: 276, winRate: 69, level: 30, trend: 'same' },
  { rank: 18, name: 'SolarFlare', avatar: '☀️', score: 55800, gamesPlayed: 234, winRate: 68, level: 29, trend: 'up' },
  { rank: 19, name: 'WindRider', avatar: '💨', score: 53400, gamesPlayed: 256, winRate: 67, level: 28, trend: 'down' },
  { rank: 20, name: 'EarthShaker', avatar: '🌍', score: 51100, gamesPlayed: 289, winRate: 66, level: 27, trend: 'same' },
];
