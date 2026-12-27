import { Play, Star, Users, TrendingUp, Sparkles, ArrowRight } from 'lucide-react';
import { games, categories, getFeaturedGames, getTrendingGames, getNewReleases } from '../data/games';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const featured = getFeaturedGames();
  const trending = getTrendingGames();
  const newReleases = getNewReleases();

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-purple-600 via-purple-700 to-pink-600 p-8 lg:p-12">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSA2MCAwIEwgMCAwIDAgNjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-50" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={20} className="text-yellow-300" />
            <span className="text-purple-200 text-sm font-medium">Welcome to PlayVerse</span>
          </div>
          <h1 className="text-3xl lg:text-5xl font-bold text-white mb-3">
            Play Free Games<br />Without Limits
          </h1>
          <p className="text-purple-100 text-lg mb-6 max-w-lg">
            Discover hundreds of free games across all categories. No subscriptions, no paywalls — just pure gaming fun.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate('all-games')}
              className="flex items-center gap-2 bg-white text-purple-700 px-6 py-3 rounded-xl font-semibold hover:bg-purple-50 transition-colors shadow-lg"
            >
              <Play size={18} />
              Browse Games
            </button>
            <button
              onClick={() => onNavigate('categories')}
              className="flex items-center gap-2 bg-white/10 text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/20 transition-colors border border-white/20"
            >
              Explore Categories
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute -right-10 -top-10 w-64 h-64 bg-pink-400/20 rounded-full blur-3xl" />
        <div className="absolute -right-20 bottom-0 w-48 h-48 bg-purple-300/20 rounded-full blur-3xl" />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Games', value: '200+', icon: '🎮', color: 'from-purple-500/20 to-purple-600/20' },
          { label: 'Active Players', value: '50K+', icon: '👥', color: 'from-blue-500/20 to-blue-600/20' },
          { label: 'Categories', value: '8', icon: '📂', color: 'from-green-500/20 to-green-600/20' },
          { label: 'All Free', value: '100%', icon: '✨', color: 'from-yellow-500/20 to-yellow-600/20' },
        ].map((stat) => (
          <div key={stat.label} className={`bg-gradient-to-br ${stat.color} rounded-xl p-4 border border-gray-800`}>
            <div className="text-2xl mb-2">{stat.icon}</div>
            <div className="text-2xl font-bold text-white">{stat.value}</div>
            <div className="text-sm text-gray-400">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Featured Games */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Star size={20} className="text-yellow-400" />
            <h2 className="text-xl font-bold text-white">Featured Games</h2>
          </div>
          <button
            onClick={() => onNavigate('all-games')}
            className="text-purple-400 text-sm font-medium hover:text-purple-300 flex items-center gap-1"
          >
            View All <ArrowRight size={14} />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featured.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>

      {/* Trending Games */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <TrendingUp size={20} className="text-green-400" />
            <h2 className="text-xl font-bold text-white">Trending Now</h2>
          </div>
          <button
            onClick={() => onNavigate('all-games')}
            className="text-purple-400 text-sm font-medium hover:text-purple-300 flex items-center gap-1"
          >
            View All <ArrowRight size={14} />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {trending.slice(0, 4).map((game) => (
            <GameCardSmall key={game.id} game={game} />
          ))}
        </div>
      </section>

      {/* Categories Quick Access */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">Browse Categories</h2>
          <button
            onClick={() => onNavigate('categories')}
            className="text-purple-400 text-sm font-medium hover:text-purple-300 flex items-center gap-1"
          >
            All Categories <ArrowRight size={14} />
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {categories.slice(0, 8).map((cat) => (
            <button
              key={cat.id}
              onClick={() => onNavigate('categories')}
              className="bg-gray-800/50 hover:bg-gray-800 border border-gray-700/50 rounded-xl p-4 text-center transition-all hover:scale-105 hover:border-gray-600"
            >
              <div className="text-3xl mb-2">{cat.icon}</div>
              <div className="text-sm font-medium text-white">{cat.name}</div>
              <div className="text-xs text-gray-500">{cat.count} games</div>
            </button>
          ))}
        </div>
      </section>

      {/* New Releases */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles size={20} className="text-cyan-400" />
            <h2 className="text-xl font-bold text-white">New Releases</h2>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {newReleases.map((game) => (
            <GameCardSmall key={game.id} game={game} />
          ))}
        </div>
      </section>
    </div>
  );
}

function GameCard({ game }: { game: typeof games[0] }) {
  return (
    <div className="group bg-gray-800/50 border border-gray-700/50 rounded-xl overflow-hidden hover:border-purple-500/50 transition-all hover:shadow-lg hover:shadow-purple-500/5">
      <div
        className="h-40 flex items-center justify-center relative"
        style={{ background: `linear-gradient(135deg, ${game.color}30, ${game.color}10)` }}
      >
        <span className="text-6xl group-hover:scale-110 transition-transform">{game.icon}</span>
        <div className="absolute top-3 right-3 flex gap-1">
          {game.trending && (
            <span className="bg-green-500/20 text-green-400 text-xs px-2 py-0.5 rounded-full font-medium">
              🔥 Hot
            </span>
          )}
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-white font-semibold mb-1">{game.title}</h3>
        <p className="text-gray-400 text-sm mb-3 line-clamp-2">{game.description}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star size={14} className="text-yellow-400 fill-yellow-400" />
            <span className="text-sm text-gray-300">{game.rating}</span>
          </div>
          <div className="flex items-center gap-1 text-gray-500">
            <Users size={14} />
            <span className="text-xs">{(game.players / 1000).toFixed(1)}K</span>
          </div>
        </div>
        <button className="w-full mt-3 bg-purple-500/20 text-purple-400 py-2 rounded-lg text-sm font-medium hover:bg-purple-500/30 transition-colors flex items-center justify-center gap-2">
          <Play size={14} /> Play Now
        </button>
      </div>
    </div>
  );
}

function GameCardSmall({ game }: { game: typeof games[0] }) {
  return (
    <div className="group bg-gray-800/50 border border-gray-700/50 rounded-xl overflow-hidden hover:border-purple-500/50 transition-all hover:shadow-lg hover:shadow-purple-500/5 cursor-pointer">
      <div
        className="h-28 flex items-center justify-center"
        style={{ background: `linear-gradient(135deg, ${game.color}30, ${game.color}10)` }}
      >
        <span className="text-4xl group-hover:scale-110 transition-transform">{game.icon}</span>
      </div>
      <div className="p-3">
        <h3 className="text-white font-medium text-sm mb-1">{game.title}</h3>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star size={12} className="text-yellow-400 fill-yellow-400" />
            <span className="text-xs text-gray-400">{game.rating}</span>
          </div>
          <span className="text-xs text-gray-500">{(game.players / 1000).toFixed(1)}K players</span>
        </div>
      </div>
    </div>
  );
}
