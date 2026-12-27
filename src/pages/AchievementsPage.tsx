import { achievements, getUnlockedAchievements, getTotalPoints, getMaxPoints } from '../data/achievements';
import { Lock, Check } from 'lucide-react';

export default function AchievementsPage() {
  const unlocked = getUnlockedAchievements();
  const totalPoints = getTotalPoints();
  const maxPoints = getMaxPoints();
  const progress = (totalPoints / maxPoints) * 100;

  const rarityColors = {
    common: { bg: 'bg-gray-500/20', border: 'border-gray-500/30', text: 'text-gray-400' },
    uncommon: { bg: 'bg-green-500/20', border: 'border-green-500/30', text: 'text-green-400' },
    rare: { bg: 'bg-blue-500/20', border: 'border-blue-500/30', text: 'text-blue-400' },
    epic: { bg: 'bg-purple-500/20', border: 'border-purple-500/30', text: 'text-purple-400' },
    legendary: { bg: 'bg-yellow-500/20', border: 'border-yellow-500/30', text: 'text-yellow-400' },
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2">Achievements</h1>
        <p className="text-gray-400">Track your gaming milestones and earn points</p>
      </div>

      {/* Progress Overview */}
      <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
          <div>
            <h2 className="text-lg font-semibold text-white mb-1">Your Progress</h2>
            <p className="text-gray-400 text-sm">
              {unlocked.length} of {achievements.length} achievements unlocked
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-purple-400">{totalPoints}</div>
            <div className="text-sm text-gray-500">of {maxPoints} points</div>
          </div>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-xs text-gray-500 mt-2">{progress.toFixed(0)}% complete</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-white">{unlocked.length}</div>
          <div className="text-xs text-gray-400">Unlocked</div>
        </div>
        <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-white">{achievements.length - unlocked.length}</div>
          <div className="text-xs text-gray-400">Locked</div>
        </div>
        <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-purple-400">{totalPoints}</div>
          <div className="text-xs text-gray-400">Points</div>
        </div>
        <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-yellow-400">{progress.toFixed(0)}%</div>
          <div className="text-xs text-gray-400">Complete</div>
        </div>
      </div>

      {/* Achievements Grid */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">All Achievements</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((achievement) => {
            const colors = rarityColors[achievement.rarity];
            return (
              <div
                key={achievement.id}
                className={`rounded-xl p-4 border transition-all ${
                  achievement.unlocked
                    ? `bg-gray-800/50 ${colors.border} hover:shadow-lg`
                    : 'bg-gray-800/30 border-gray-700/30 opacity-60'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${
                    achievement.unlocked ? colors.bg : 'bg-gray-700/50'
                  }`}>
                    {achievement.unlocked ? achievement.icon : <Lock size={20} className="text-gray-500" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className={`font-semibold text-sm ${achievement.unlocked ? 'text-white' : 'text-gray-400'}`}>
                        {achievement.title}
                      </h3>
                      {achievement.unlocked && (
                        <Check size={14} className="text-green-400 flex-shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{achievement.description}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${colors.bg} ${colors.text}`}>
                        {achievement.rarity}
                      </span>
                      <span className="text-xs text-gray-500">{achievement.points} pts</span>
                    </div>
                    {achievement.unlockedDate && (
                      <p className="text-xs text-gray-600 mt-1">
                        Unlocked {new Date(achievement.unlockedDate).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
