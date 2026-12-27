import { useState } from 'react';
import { Search, Star, Users, Play, SlidersHorizontal, Grid, List } from 'lucide-react';
import { games, categories } from '../data/games';

export default function AllGamesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredGames = games
    .filter((game) => {
      const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        game.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || game.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'popular': return b.players - a.players;
        case 'rating': return b.rating - a.rating;
        case 'name': return a.title.localeCompare(b.title);
        default: return 0;
      }
    });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2">All Games</h1>
        <p className="text-gray-400">Browse our entire collection of free games</p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1 relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            placeholder="Search games..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-xl pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
          />
        </div>
        <div className="flex gap-3">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.icon} {cat.name}</option>
            ))}
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors"
          >
            <option value="popular">Most Popular</option>
            <option value="rating">Highest Rated</option>
            <option value="name">A-Z</option>
          </select>
          <div className="hidden sm:flex bg-gray-800 border border-gray-700 rounded-xl overflow-hidden">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-3 ${viewMode === 'grid' ? 'bg-purple-500/20 text-purple-400' : 'text-gray-500 hover:text-white'}`}
            >
              <Grid size={18} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-3 ${viewMode === 'list' ? 'bg-purple-500/20 text-purple-400' : 'text-gray-500 hover:text-white'}`}
            >
              <List size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-400">
          Showing <span className="text-white font-medium">{filteredGames.length}</span> games
        </p>
      </div>

      {/* Games Grid */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredGames.map((game) => (
            <div key={game.id} className="group bg-gray-800/50 border border-gray-700/50 rounded-xl overflow-hidden hover:border-purple-500/50 transition-all hover:shadow-lg hover:shadow-purple-500/5">
              <div
                className="h-36 flex items-center justify-center relative"
                style={{ background: `linear-gradient(135deg, ${game.color}30, ${game.color}10)` }}
              >
                <span className="text-5xl group-hover:scale-110 transition-transform">{game.icon}</span>
                {game.newRelease && (
                  <span className="absolute top-3 left-3 bg-cyan-500/20 text-cyan-400 text-xs px-2 py-0.5 rounded-full font-medium">
                    ✨ New
                  </span>
                )}
                {game.trending && (
                  <span className="absolute top-3 right-3 bg-green-500/20 text-green-400 text-xs px-2 py-0.5 rounded-full font-medium">
                    🔥 Hot
                  </span>
                )}
              </div>
              <div className="p-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs text-gray-500 uppercase">{categories.find(c => c.id === game.category)?.name}</span>
                </div>
                <h3 className="text-white font-semibold mb-1">{game.title}</h3>
                <p className="text-gray-400 text-sm mb-3 line-clamp-2">{game.description}</p>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1">
                    <Star size={14} className="text-yellow-400 fill-yellow-400" />
                    <span className="text-sm text-gray-300">{game.rating}</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-500">
                    <Users size={14} />
                    <span className="text-xs">{(game.players / 1000).toFixed(1)}K</span>
                  </div>
                </div>
                <button className="w-full bg-purple-500/20 text-purple-400 py-2 rounded-lg text-sm font-medium hover:bg-purple-500/30 transition-colors flex items-center justify-center gap-2">
                  <Play size={14} /> Play Free
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredGames.map((game) => (
            <div key={game.id} className="group bg-gray-800/50 border border-gray-700/50 rounded-xl p-4 hover:border-purple-500/50 transition-all flex items-center gap-4">
              <div
                className="w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `linear-gradient(135deg, ${game.color}30, ${game.color}10)` }}
              >
                <span className="text-3xl">{game.icon}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-white font-semibold">{game.title}</h3>
                  {game.trending && <span className="text-xs text-green-400">🔥</span>}
                  {game.newRelease && <span className="text-xs text-cyan-400">✨ New</span>}
                </div>
                <p className="text-gray-400 text-sm truncate">{game.description}</p>
              </div>
              <div className="hidden md:flex items-center gap-6">
                <div className="text-center">
                  <div className="flex items-center gap-1">
                    <Star size={14} className="text-yellow-400 fill-yellow-400" />
                    <span className="text-sm text-white">{game.rating}</span>
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-gray-400">{(game.players / 1000).toFixed(1)}K</div>
                  <div className="text-xs text-gray-500">players</div>
                </div>
                <div className="text-center">
                  <span className="text-xs text-gray-500 uppercase">{categories.find(c => c.id === game.category)?.name}</span>
                </div>
              </div>
              <button className="bg-purple-500/20 text-purple-400 px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-500/30 transition-colors flex items-center gap-2 flex-shrink-0">
                <Play size={14} /> Play
              </button>
            </div>
          ))}
        </div>
      )}

      {filteredGames.length === 0 && (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🎮</div>
          <h3 className="text-xl font-semibold text-white mb-2">No games found</h3>
          <p className="text-gray-400">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
}
