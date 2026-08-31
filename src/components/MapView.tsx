import React from 'react';
import { LocationNode } from '../data/types';
import { ALL_LOCATIONS } from '../data/locations';
import { Store, Building, Cross, Trees, TrainTrack, ChevronRight, Zap, AlertTriangle } from 'lucide-react';

interface MapViewProps {
  currentAp: number;
  onSelectLocation: (locationId: string) => void;
}

const LOCATION_ICONS: Record<string, React.FC<{ className?: string }>> = {
  Store, Building, Cross, Trees, TrainTrack
};

export const MapView: React.FC<MapViewProps> = ({ currentAp, onSelectLocation }) => {
  const getRiskBadge = (risk: LocationNode['riskLevel']) => {
    switch (risk) {
      case 'LOW':
        return { text: '低风险', bg: 'bg-emerald-100 text-emerald-800 border-emerald-300' };
      case 'MEDIUM':
        return { text: '中等风险', bg: 'bg-amber-100 text-amber-800 border-amber-300' };
      case 'HIGH':
        return { text: '高危区域', bg: 'bg-rose-100 text-rose-800 border-rose-300 font-bold' };
      case 'DANGER':
      default:
        return { text: '极度危险', bg: 'bg-purple-100 text-purple-900 border-purple-300 font-bold animate-pulse' };
    }
  };

  return (
    <div className="flex-1 flex flex-col p-3 bg-gradient-to-b from-[#FFF8EE] to-[#FFF3E0] overflow-y-auto">
      {/* Top Banner */}
      <div className="mb-3 bg-[#FFE8D6] p-3 rounded-2xl border border-[#8B5E3C]/15 shadow-sm">
        <h2 className="text-base font-bold text-[#8B5E3C] flex items-center gap-1.5">
          <AlertTriangle className="w-4 h-4 text-amber-600" />
          异常都市探查地图
        </h2>
        <p className="text-xs text-[#8B5E3C]/80 mt-0.5">
          每一步探索都消耗行动力，不同地点倾斜不同的求生资源与高危挑战。
        </p>
      </div>

      {/* Map Nodes List */}
      <div className="flex flex-col gap-2.5 my-auto pb-2">
        {ALL_LOCATIONS.map((loc) => {
          const IconComponent = LOCATION_ICONS[loc.icon] || Store;
          const riskBadge = getRiskBadge(loc.riskLevel);
          const canAfford = currentAp >= loc.apCost;

          return (
            <div
              key={loc.id}
              onClick={() => canAfford && onSelectLocation(loc.id)}
              className={`p-3.5 rounded-3xl border-2 transition-all duration-200 flex items-center justify-between shadow-warm-sm ${
                canAfford
                  ? 'bg-[#FFF9F2] border-[#8B5E3C]/20 hover:border-amber-400 cursor-pointer active:scale-[0.99]'
                  : 'bg-stone-100/80 border-stone-300 opacity-60 cursor-not-allowed'
              }`}
            >
              {/* Left: Location Icon & Text */}
              <div className="flex items-start gap-3">
                <div className={`p-3 rounded-2xl border shadow-sm ${
                  loc.riskLevel === 'HIGH' ? 'bg-rose-100 text-rose-600 border-rose-200' : 'bg-amber-100 text-[#8B5E3C] border-amber-200'
                }`}>
                  <IconComponent className="w-6 h-6" />
                </div>

                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-sm text-[#8B5E3C]">{loc.name}</h3>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full border ${riskBadge.bg}`}>
                      {riskBadge.text}
                    </span>
                  </div>

                  <p className="text-xs text-[#8B5E3C]/75 line-clamp-1 mt-1">
                    {loc.description}
                  </p>

                  <div className="flex items-center gap-1.5 mt-2">
                    <span className="text-[10px] font-semibold text-amber-800 bg-amber-100/70 px-2 py-0.5 rounded-md">
                      📦 倾斜: {loc.lootFocus}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: AP Cost & Action Arrow */}
              <div className="flex flex-col items-end gap-1 shrink-0 ml-2">
                <span className={`text-xs font-extrabold flex items-center gap-0.5 px-2 py-1 rounded-xl border ${
                  canAfford ? 'bg-amber-200/80 text-amber-900 border-amber-300' : 'bg-stone-200 text-stone-600 border-stone-300'
                }`}>
                  <Zap className="w-3.5 h-3.5 fill-amber-500 text-amber-600" />
                  {loc.apCost} AP
                </span>
                <ChevronRight className={`w-5 h-5 ${canAfford ? 'text-[#8B5E3C]' : 'text-stone-400'}`} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
