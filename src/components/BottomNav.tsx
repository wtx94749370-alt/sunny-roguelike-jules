import React from 'react';
import { Map, ShoppingBag, BookOpen, Sparkles, ScrollText } from 'lucide-react';

export type NavTab = 'MAP' | 'BAG' | 'SKILLS' | 'TALENT' | 'LOG';

interface BottomNavProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  inventoryCount: number;
  skillsCount: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onTabChange,
  inventoryCount,
  skillsCount
}) => {
  const tabs = [
    { id: 'MAP' as NavTab, label: '地图', icon: Map },
    { id: 'BAG' as NavTab, label: '背包', icon: ShoppingBag, badge: inventoryCount },
    { id: 'SKILLS' as NavTab, label: '技能', icon: BookOpen, badge: skillsCount },
    { id: 'TALENT' as NavTab, label: '天赋', icon: Sparkles },
    { id: 'LOG' as NavTab, label: '日志', icon: ScrollText },
  ];

  return (
    <nav className="bg-[#FFF3E0] border-t-2 border-[#8B5E3C]/20 px-2 py-1.5 flex justify-around items-center rounded-t-2xl shadow-lg shrink-0">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`relative flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all duration-200 ${
              isActive
                ? 'bg-[#8B5E3C] text-white shadow-md -translate-y-0.5'
                : 'text-[#8B5E3C]/70 hover:text-[#8B5E3C] hover:bg-amber-100/50'
            }`}
          >
            <div className="relative">
              <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-2'}`} />
              {tab.badge !== undefined && tab.badge > 0 && (
                <span className={`absolute -top-1.5 -right-2 text-[10px] font-bold px-1.5 py-0.2 rounded-full border ${
                  isActive
                    ? 'bg-amber-300 text-amber-950 border-white'
                    : 'bg-rose-500 text-white border-white'
                }`}>
                  {tab.badge}
                </span>
              )}
            </div>
            <span className="text-[11px] font-bold mt-0.5">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
