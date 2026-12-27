import { useState } from 'react';
import { User, Gamepad2, Trophy, Star, Clock, Edit3, Camera, Award, TrendingUp } from 'lucide-react';
import { getTotalPoints, getUnlockedAchievements } from '../data/achievements';

export default function ProfilePage() {
  const [editing, setEditing] = useState(false);
  const [username, setUsername] = useState('GamerPro2025');
  const [bio, setBio] = useState('Passionate gamer who loves puzzles and strategy games!');
  const totalPoints = getTotalPoints();
  const unlockedCount = getUnlockedAchievements().length;

  const stats = [
    { label: 'Games Played', value: '147', icon: Gamepad2, color: 'text-purple-400' },
    { label: 'Hours Played', value: '234', icon: Clock, color: 'text-blue-400' },
    { label: 'Achievements', value: `${unlockedCount}`, icon: Award, color: 'text-yellow-400' },
    { label: 'Points', value: `${totalPoints}`, icon: Star, color: 'text-green-400' },
    { label: 'Win Rate', value: '76%', icon: TrendingUp, color: 'text-cyan-400' },
    { label: 'Rank', value: '#42', icon: Trophy, color: 'text-pink-400' },
  ];

  const recentActivity = [
    { game: 'Space Invaders', action: 'New high score!', time: '2 hours ago', icon: '🚀' },
    { game: 'Chess Master', action: 'Won a match', time: '5 hours ago', icon: '♟️' },
    { game: 'Puzzle Kingdom', action: 'Completed Level 25', time: '1 day ago', icon: '🧩' },
    { game: 'Dragon Quest', action: 'Achievement unlocked', time: '2 days ago', icon: '🐉' },
    { game: 'Gem Crush', action: 'Reached Level 50', time: '3 days ago', icon: '💎' },
  ];

  const favoriteGenres = [
    { name: 'Puzzle', games: 42, color: 'bg-purple-500' },
    { name: 'Strategy', games: 35, color: 'bg-blue-500' },
    { name: 'Action', games: 28, color: 'bg-red-500' },
    { name: 'Arcade', games: 22, color: 'bg-green-500' },
    { name: 'Adventure', games: 20, color: 'bg-cyan-500' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2">My Profile</h1>
        <p className="text-gray-400">Manage your profile and view your gaming stats</p>
      </div>

      {/* Profile Card */}
      <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-purple-600/30 to-pink-600/30 relative">
          <button className="absolute top-4 right-4 bg-gray-900/50 text-white p-2 rounded-lg hover:bg-gray-900/80 transition-colors">
            <Camera size={16} />
          </button>
        </div>
        <div className="px-6 pb-6 -mt-12">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4">
            <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 border-4 border-gray-800 flex items-center justify-center text-4xl shadow-lg">
              🎮
            </div>
            <div className="flex-1">
              {editing ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white w-full focus:outline-none focus:border-purple-500"
                  />
                  <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white w-full focus:outline-none focus:border-purple-500 resize-none"
                    rows={2}
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditing(false)}
                      className="bg-purple-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-600 transition-colors"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditing(false)}
                      className="bg-gray-700 text-gray-300 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-600 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3">
                    <h2 className="text-xl font-bold text-white">{username}</h2>
                    <button
                      onClick={() => setEditing(true)}
                      className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-gray-700 transition-colors"
                    >
                      <Edit3 size={14} />
                    </button>
                  </div>
                  <p className="text-gray-400 text-sm mt-1">{bio}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="text-xs text-purple-400 bg-purple-500/20 px-2 py-1 rounded-full">Level 24</span>
                    <span className="text-xs text-gray-500">Member since Jan 2025</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4 text-center">
              <Icon size={20} className={`${stat.color} mx-auto mb-2`} />
              <div className="text-xl font-bold text-white">{stat.value}</div>
              <div className="text-xs text-gray-500">{stat.label}</div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-gray-700/30 hover:bg-gray-700/50 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-gray-700 flex items-center justify-center text-xl">
                  {activity.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium">{activity.game}</p>
                  <p className="text-gray-400 text-xs">{activity.action}</p>
                </div>
                <span className="text-xs text-gray-500 flex-shrink-0">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Favorite Genres */}
        <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Favorite Genres</h3>
          <div className="space-y-4">
            {favoriteGenres.map((genre) => (
              <div key={genre.name}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-300">{genre.name}</span>
                  <span className="text-xs text-gray-500">{genre.games} games</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className={`${genre.color} h-2 rounded-full transition-all`}
                    style={{ width: `${(genre.games / 50) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
