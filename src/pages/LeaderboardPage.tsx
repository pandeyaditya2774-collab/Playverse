import { useState } from 'react';
import { Trophy, TrendingUp, TrendingDown, Minus, Medal, Crown, Star } from 'lucide-react';
import { leaderboardData } from '../data/leaderboard';

export default function LeaderboardPage() {
  const [timeRange, setTimeRange] = useState('all');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2">Leaderboard</h1>
          <p className="text-gray-400">Top players on PlayVerse</p>
        </div>
        <div className="flex bg-gray-800 rounded-xl p-1 border border-gray-700">
          {['all', 'monthly', 'weekly'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize
                ${timeRange === range ? 'bg-purple-500/20 text-purple-400' : 'text-gray-400 hover:text-white'}`}
            >
              {range === 'all' ? 'All Time' : range}
            </button>
          ))}
        </div>
      </div>

      {/* Top 3 Podium */}
      <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
        {/* 2nd place */}
        <div className="flex flex-col items-center pt-8">
          <div className="w-16 h-16 rounded-full bg-gray-800 border-2 border-gray-400 flex items-center justify-center text-2xl mb-2">
            {leaderboardData[1].avatar}
          </div>
          <span className="text-white font-medium text-sm">{leaderboardData[1].name}</span>
          <span className="text-gray-400 text-xs">{(leaderboardData[1].score / 1000).toFixed(1)}K pts</span>
          <div className="mt-2 w-full h-20 bg-gradient-to-t from-gray-700 to-gray-600 rounded-t-xl flex items-center justify-center">
            <Medal size={24} className="text-gray-300" />
          </div>
        </div>
        {/* 1st place */}
        <div className="flex flex-col items-center">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 border-2 border-yellow-300 flex items-center justify-center text-3xl mb-2 shadow-lg shadow-yellow-500/20">
            {leaderboardData[0].avatar}
          </div>
          <span className="text-white font-semibold">{leaderboardData[0].name}</span>
          <span className="text-yellow-400 text-sm font-medium">{(leaderboardData[0].score / 1000).toFixed(1)}K pts</span>
          <div className="mt-2 w-full h-28 bg-gradient-to-t from-yellow-600/30 to-yellow-500/10 rounded-t-xl flex items-center justify-center border border-yellow-500/20">
            <Crown size={28} className="text-yellow-400" />
          </div>
        </div>
        {/* 3rd place */}
        <div className="flex flex-col items-center pt-12">
          <div className="w-14 h-14 rounded-full bg-gray-800 border-2 border-amber-600 flex items-center justify-center text-xl mb-2">
            {leaderboardData[2].avatar}
          </div>
          <span className="text-white font-medium text-sm">{leaderboardData[2].name}</span>
          <span className="text-gray-400 text-xs">{(leaderboardData[2].score / 1000).toFixed(1)}K pts</span>
          <div className="mt-2 w-full h-14 bg-gradient-to-t from-amber-700/30 to-amber-600/10 rounded-t-xl flex items-center justify-center">
            <Medal size={20} className="text-amber-600" />
          </div>
        </div>
      </div>

      {/* Full Leaderboard Table */}
      <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4">Rank</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4">Player</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4 hidden sm:table-cell">Level</th>
                <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4">Score</th>
                <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4 hidden md:table-cell">Games</th>
                <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4 hidden md:table-cell">Win Rate</th>
                <th className="text-center text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-4 hidden lg:table-cell">Trend</th>
              </tr>
            </thead>
            <tbody>
              {leaderboardData.map((entry) => (
                <tr key={entry.rank} className="border-b border-gray-700/50 hover:bg-gray-700/20 transition-colors">
                  <td className="px-6 py-4">
                    <span className={`font-bold ${
                      entry.rank === 1 ? 'text-yellow-400' :
                      entry.rank === 2 ? 'text-gray-300' :
                      entry.rank === 3 ? 'text-amber-600' :
                      'text-gray-500'
                    }`}>
                      #{entry.rank}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-lg">
                        {entry.avatar}
                      </div>
                      <span className="text-white font-medium">{entry.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 hidden sm:table-cell">
                    <span className="text-purple-400 text-sm font-medium">Lv. {entry.level}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-white font-semibold">{entry.score.toLocaleString()}</span>
                  </td>
                  <td className="px-6 py-4 text-right hidden md:table-cell">
                    <span className="text-gray-400">{entry.gamesPlayed}</span>
                  </td>
                  <td className="px-6 py-4 text-right hidden md:table-cell">
                    <span className={`text-sm font-medium ${
                      entry.winRate >= 80 ? 'text-green-400' :
                      entry.winRate >= 70 ? 'text-yellow-400' :
                      'text-gray-400'
                    }`}>
                      {entry.winRate}%
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center hidden lg:table-cell">
                    {entry.trend === 'up' && <TrendingUp size={16} className="text-green-400 mx-auto" />}
                    {entry.trend === 'down' && <TrendingDown size={16} className="text-red-400 mx-auto" />}
                    {entry.trend === 'same' && <Minus size={16} className="text-gray-500 mx-auto" />}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
