import React from 'react';
import { Home, Search, Heart, Calendar, User } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface MobileBottomNavProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ currentPath, onNavigate }) => {
  const { savedPropertyIds, appointments } = useApp();

  // Hide on desktop or inside dashboard
  if (currentPath.startsWith('/dashboard')) {
    return null;
  }

  const upcomingVisitsCount = appointments.filter(a => a.status === 'Upcoming').length;

  const navItems = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Search', path: '/properties', icon: Search },
    { label: 'Saved', path: '/saved', icon: Heart, badge: savedPropertyIds.length },
    { label: 'Visits', path: '/account/visits', icon: Calendar, badge: upcomingVisitsCount },
    { label: 'Profile', path: '/account', icon: User }
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#141517]/95 backdrop-blur-lg border-t border-[#25272B] px-3 py-2">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const isActive = currentPath === item.path || (item.path !== '/' && currentPath.startsWith(item.path));
          const Icon = item.icon;
          return (
            <button
              key={item.path}
              onClick={() => onNavigate(item.path)}
              className={`flex flex-col items-center justify-center py-1 px-3 relative transition-all ${
                isActive ? 'text-[#FAF9F5]' : 'text-[#71737D] hover:text-[#B79D7D]'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? 'text-[#B79D7D]' : ''}`} />
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2 w-4 h-4 bg-[#B79D7D] text-[#141517] text-[9px] font-bold rounded-full flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className={`text-[10px] tracking-wider uppercase mt-1 font-medium ${isActive ? 'text-white font-semibold' : ''}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
