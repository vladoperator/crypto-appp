import React from 'react';
import { BarChart3, Repeat, Droplets, Settings } from 'lucide-react';

export const BottomNavBar = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'portfolio', label: 'Portfolio', icon: BarChart3 },
    { id: 'swap', label: 'Swap', icon: Repeat },
    { id: 'liquidity', label: 'Liquidity', icon: Droplets },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <nav className="absolute bottom-0 w-full px-4 pt-2 z-20 nav-bar">
      <ul className="flex justify-between items-center nav-glass rounded-[32px] px-6 py-2.5 mb-1 shadow-lg border border-white/60">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <li
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="flex flex-col items-center space-y-0.5 cursor-pointer transition-all active:scale-95"
            >
              <div
                className={`p-2 rounded-full transition-all ${
                  isActive
                    ? 'bg-white/90 text-gray-900 shadow-md transform -translate-y-0.5'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <span
                className={`text-[10px] font-bold transition-all ${
                  isActive ? 'text-gray-900 font-extrabold' : 'text-gray-500'
                }`}
              >
                {item.label}
              </span>
            </li>
          );
        })}
      </ul>
      
      {/* Home Indicator Line */}
      <div className="w-full flex justify-center pb-1">
        <div className="w-1/3 h-1 bg-gray-900 rounded-full opacity-80" />
      </div>
    </nav>
  );
};
export default BottomNavBar;
