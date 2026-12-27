import { useState } from 'react';
import { Search, Bell, User, LogIn } from 'lucide-react';

interface TopNavProps {
  onNavigate: (page: string) => void;
  onSearch: (query: string) => void;
}

export default function TopNav({ onNavigate, onSearch }: TopNavProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
      onNavigate('all-games');
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-[#080A12]/80 backdrop-blur-xl border-b border-[#1E293B]">
      <div className="flex items-center justify-between px-4 lg:px-6 h-16">
        {/* Logo - visible on mobile when sidebar is hidden */}
        <div className="flex items-center gap-2.5 lg:hidden ml-12">
          <div className="w-8 h-8 bg-gradient-to-br from-[#8B5CF6] to-[#3B82F6] rounded-lg flex items-center justify-center text-white font-bold text-xs">P</div>
          <span className="text-white font-bold text-base">Play<span className="text-[#8B5CF6]">Verse</span></span>
        </div>

        {/* Search */}
        <form onSubmit={handleSearch} className="flex-1 max-w-md mx-4 hidden sm:block">
          <div className={`relative transition-all duration-200 ${searchFocused ? 'scale-[1.02]' : ''}`}>
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" />
            <input
              type="text"
              placeholder="Search games..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              className="w-full bg-[#141B2D] border border-[#1E293B] rounded-xl pl-9 pr-4 py-2 text-sm text-white placeholder-[#64748B] focus:outline-none focus:border-[#8B5CF6]/50 focus:bg-[#141B2D] transition-all"
            />
          </div>
        </form>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <button className="relative p-2.5 text-[#94A3B8] hover:text-white hover:bg-[#141B2D] rounded-xl transition-colors">
            <Bell size={18} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-[#8B5CF6] rounded-full" />
          </button>
          <button onClick={() => onNavigate('profile')} className="flex items-center gap-2 p-1.5 pr-3 hover:bg-[#141B2D] rounded-xl transition-colors">
            <div className="w-8 h-8 bg-gradient-to-br from-[#8B5CF6] to-[#3B82F6] rounded-lg flex items-center justify-center">
              <User size={14} className="text-white" />
            </div>
            <span className="text-sm text-[#94A3B8] hidden md:block">Player</span>
          </button>
        </div>
      </div>
    </header>
  );
}
