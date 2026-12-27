import { useState } from 'react';
import { Home, Compass, Gamepad2, Grid3X3, Trophy, Award, User, Settings, Menu, X, ChevronLeft } from 'lucide-react';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const navItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'discover', label: 'Discover Games', icon: Compass },
  { id: 'all-games', label: 'All Games', icon: Gamepad2 },
  { id: 'categories', label: 'Categories', icon: Grid3X3 },
  { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
  { id: 'achievements', label: 'Achievements', icon: Award },
  { id: 'profile', label: 'My Profile', icon: User },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}
      <button onClick={() => setMobileOpen(true)} className="fixed top-4 left-4 z-50 lg:hidden bg-[#141B2D] text-white p-2.5 rounded-xl shadow-lg border border-[#1E293B]">
        <Menu size={20} />
      </button>
      <aside className={`fixed top-0 left-0 h-full z-50 bg-[#0C1019] border-r border-[#1E293B] transition-all duration-300 flex flex-col
        ${collapsed ? 'w-[72px]' : 'w-[240px]'}
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:relative`}>
        <div className="flex items-center justify-between p-4 border-b border-[#1E293B]">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-9 h-9 bg-gradient-to-br from-[#8B5CF6] to-[#3B82F6] rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0 shadow-lg shadow-purple-500/20">
              P
            </div>
            {!collapsed && <span className="text-white font-bold text-lg tracking-tight whitespace-nowrap">Play<span className="text-[#8B5CF6]">Verse</span></span>}
          </div>
          <button onClick={() => setCollapsed(!collapsed)} className="hidden lg:flex text-[#94A3B8] hover:text-white p-1.5 rounded-lg hover:bg-[#141B2D] transition-colors">
            <ChevronLeft size={16} className={`transition-transform ${collapsed ? 'rotate-180' : ''}`} />
          </button>
          <button onClick={() => setMobileOpen(false)} className="lg:hidden text-[#94A3B8] hover:text-white p-1"><X size={20} /></button>
        </div>
        <nav className="flex-1 py-3 px-2.5 space-y-0.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button key={item.id} onClick={() => { onNavigate(item.id); setMobileOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative
                  ${isActive ? 'bg-[#8B5CF6]/10 text-[#8B5CF6]' : 'text-[#94A3B8] hover:text-white hover:bg-[#141B2D]'}`}>
                {isActive && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-[#8B5CF6] rounded-r-full" />}
                <Icon size={19} className={`flex-shrink-0 ${isActive ? 'text-[#8B5CF6]' : 'text-[#64748B] group-hover:text-[#94A3B8]'}`} />
                {!collapsed && <span className="text-[13px] font-medium whitespace-nowrap">{item.label}</span>}
              </button>
            );
          })}
        </nav>
        {!collapsed && (
          <div className="p-3 border-t border-[#1E293B]">
            <div className="bg-gradient-to-br from-[#8B5CF6]/10 to-[#3B82F6]/10 rounded-xl p-3 border border-[#8B5CF6]/20">
              <p className="text-[11px] text-[#94A3B8] mb-0.5">All games free forever</p>
              <p className="text-[12px] text-[#8B5CF6] font-medium">Play without limits 🎮</p>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
