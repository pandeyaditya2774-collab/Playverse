import { categories, getGamesByCategory } from '../data/games';
import { Play, Star } from 'lucide-react';

export default function CategoriesPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2">Game Categories</h1>
        <p className="text-gray-400">Explore games by category — all free to play</p>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {categories.map((category) => {
          const categoryGames = getGamesByCategory(category.id);
          return (
            <div
              key={category.id}
              className="bg-gray-800/50 border border-gray-700/50 rounded-xl overflow-hidden hover:border-purple-500/50 transition-all group"
            >
              <div
                className="h-32 flex items-center justify-center relative"
                style={{ background: `linear-gradient(135deg, ${category.color}20, ${category.color}05)` }}
              >
                <span className="text-5xl group-hover:scale-110 transition-transform">{category.icon}</span>
                <div className="absolute bottom-3 right-3 bg-gray-900/80 text-white text-xs px-2 py-1 rounded-full">
                  {category.count} games
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-white font-semibold text-lg mb-2">{category.name}</h3>
                <div className="space-y-2">
                  {categoryGames.slice(0, 3).map((game) => (
                    <div key={game.id} className="flex items-center gap-2 text-sm">
                      <span className="text-lg">{game.icon}</span>
                      <span className="text-gray-300 flex-1 truncate">{game.title}</span>
                      <div className="flex items-center gap-0.5">
                        <Star size={10} className="text-yellow-400 fill-yellow-400" />
                        <span className="text-gray-500 text-xs">{game.rating}</span>
                      </div>
                    </div>
                  ))}
                </div>
                {categoryGames.length > 3 && (
                  <p className="text-xs text-gray-500 mt-2">+{categoryGames.length - 3} more games</p>
                )}
                <button className="w-full mt-3 bg-gray-700/50 text-gray-300 py-2 rounded-lg text-sm font-medium hover:bg-purple-500/20 hover:text-purple-400 transition-colors flex items-center justify-center gap-2">
                  <Play size={14} /> Browse {category.name}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
