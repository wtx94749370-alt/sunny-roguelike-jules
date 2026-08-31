import React from 'react';
import { GameState, getPlayerEffectiveStats } from '../engine/gameEngine';
import { Heart, Zap, Sun, MapPin, Shield, Sword } from 'lucide-react';
import { ALL_LOCATIONS } from '../data/locations';

interface HeaderBarProps {
  state: GameState;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({ state }) => {
  const hpPercent = Math.max(0, Math.min(100, Math.round((state.hp / state.maxHp) * 100)));
  const currentLocation = ALL_LOCATIONS.find(l => l.id === state.currentLocationId);
  const { atk, def } = getPlayerEffectiveStats(state);

  return (
    <header className="bg-[#FFF3E0] border-b-2 border-[#8B5E3C]/20 p-3 shadow-sm flex flex-col gap-2 rounded-b-2xl">
      {/* Top Row: Day & Location */}
      <div className="flex items-center justify-between text-xs font-bold text-[#8B5E3C]">
        <div className="flex items-center gap-1 bg-[#FFE8D6] px-2.5 py-1 rounded-full border border-[#8B5E3C]/15 shadow-sm">
          <Sun className="w-3.5 h-3.5 text-amber-500 animate-spin-slow" />
          <span>第 {state.day} 天</span>
        </div>

        <div className="flex items-center gap-1.5 bg-[#E8F5E9] text-[#52796F] px-2.5 py-1 rounded-full border border-[#52796F]/20">
          <MapPin className="w-3.5 h-3.5 text-[#52796F]" />
          <span className="truncate max-w-[120px]">
            {currentLocation ? currentLocation.name : '都市探查中'}
          </span>
        </div>

        {/* Atk & Def Badges */}
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-0.5 text-rose-700 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-200">
            <Sword className="w-3 h-3" /> {atk}
          </span>
          <span className="flex items-center gap-0.5 text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
            <Shield className="w-3 h-3" /> {def}
          </span>
        </div>
      </div>

      {/* Bottom Row: HP and AP Bars */}
      <div className="flex items-center justify-between gap-3 pt-1">
        {/* HP Bar */}
        <div className="flex-1 flex items-center gap-1.5">
          <div className="flex items-center justify-center w-7 h-7 rounded-full bg-rose-100 text-rose-500 border border-rose-300 shadow-sm shrink-0">
            <Heart className="w-4 h-4 fill-rose-500" />
          </div>
          <div className="flex-1">
            <div className="flex justify-between text-[11px] font-bold text-[#8B5E3C] mb-0.5">
              <span>生命值</span>
              <span>{state.hp} / {state.maxHp}</span>
            </div>
            <div className="w-full h-3 bg-[#E8D5C4] rounded-full overflow-hidden p-0.5 border border-[#8B5E3C]/20">
              <div
                className="h-full bg-gradient-to-r from-rose-400 to-rose-500 rounded-full transition-all duration-300"
                style={{ width: `${hpPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* AP Dots */}
        <div className="flex items-center gap-1.5 bg-amber-100/60 px-2.5 py-1.5 rounded-xl border border-amber-300/40">
          <Zap className="w-4 h-4 text-amber-600 fill-amber-400 shrink-0" />
          <div className="flex gap-1">
            {Array.from({ length: state.maxAp }).map((_, i) => (
              <div
                key={i}
                className={`w-2.5 h-3.5 rounded-sm transition-all duration-200 ${
                  i < state.ap
                    ? 'bg-amber-500 shadow-sm border border-amber-600'
                    : 'bg-amber-200/60 border border-amber-300/40'
                }`}
              />
            ))}
          </div>
          <span className="text-xs font-bold text-amber-800 ml-0.5">
            {state.ap}/{state.maxAp}
          </span>
        </div>
      </div>
    </header>
  );
};
