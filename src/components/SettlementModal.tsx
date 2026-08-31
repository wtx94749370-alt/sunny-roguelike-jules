import React from 'react';
import { GameState } from '../engine/gameEngine';
import { evaluatePlayerBuild, getRandomDeathEpitaph } from '../engine/statsEngine';
import { Trophy, Skull, RefreshCw, Calendar, MapPin, Sword, Package, Sparkles } from 'lucide-react';

interface SettlementModalProps {
  state: GameState;
  onRestart: () => void;
}

export const SettlementModal: React.FC<SettlementModalProps> = ({
  state,
  onRestart
}) => {
  const isVictory = state.stats.isVictory;
  const buildEval = evaluatePlayerBuild(state);
  const epitaph = getRandomDeathEpitaph();

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className={`w-full max-w-[400px] rounded-3xl p-5 shadow-warm-lg flex flex-col max-h-[92vh] overflow-y-auto animate-in zoom-in duration-300 border-4 ${
        isVictory
          ? 'bg-gradient-to-b from-[#FFF9F2] via-[#FFF3E0] to-amber-100 border-amber-400'
          : 'bg-gradient-to-b from-[#FFF9F2] via-[#FFF3E0] to-rose-100 border-rose-300'
      }`}>

        {/* Header Badge & Title */}
        <div className="flex flex-col items-center text-center mb-3">
          <div className={`w-14 h-14 rounded-3xl flex items-center justify-center border-2 shadow-md mb-2 ${
            isVictory ? 'bg-amber-400 text-amber-950 border-amber-500 animate-bounce' : 'bg-rose-500 text-white border-rose-600'
          }`}>
            {isVictory ? <Trophy className="w-8 h-8" /> : <Skull className="w-8 h-8" />}
          </div>

          <h2 className="text-2xl font-black text-[#8B5E3C]">
            {isVictory ? '🎉 规则突破！达成通关' : '💀 局终·规则吞噬'}
          </h2>
          <span className="text-xs font-bold text-[#8B5E3C]/70 mt-0.5">
            {isVictory ? '你成功解开了落日都市的核心异象！' : '在落日余晖中，你的意识渐渐模糊...'}
          </span>
        </div>

        {/* Cause of Death / Epitaph Box */}
        {!isVictory && (
          <div className="bg-rose-100/70 p-3 rounded-2xl border border-rose-200 mb-3 text-center">
            <span className="text-[10px] font-extrabold text-rose-800 uppercase block mb-1">
              死因鉴定
            </span>
            <p className="text-xs font-bold text-rose-950 mb-1">
              "{state.stats.causeOfDeath}"
            </p>
            <p className="text-[11px] italic text-rose-800/80">
              {epitaph}
            </p>
          </div>
        )}

        {/* Run Statistics Grid */}
        <div className="bg-[#FFF3E0] p-3 rounded-2xl border border-[#8B5E3C]/15 mb-3">
          <span className="text-xs font-extrabold text-[#8B5E3C] block mb-2">
            📊 本局数据汇总
          </span>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex items-center gap-1.5 bg-[#FFF9F2] p-2 rounded-xl border border-[#8B5E3C]/10">
              <Calendar className="w-4 h-4 text-amber-600" />
              <div className="flex flex-col">
                <span className="text-[10px] text-[#8B5E3C]/60">生存天数</span>
                <span className="font-bold text-[#8B5E3C]">{state.stats.daysSurvived} 天</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 bg-[#FFF9F2] p-2 rounded-xl border border-[#8B5E3C]/10">
              <MapPin className="w-4 h-4 text-emerald-600" />
              <div className="flex flex-col">
                <span className="text-[10px] text-[#8B5E3C]/60">探索地点</span>
                <span className="font-bold text-[#8B5E3C]">{state.stats.locationsVisited} 处</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 bg-[#FFF9F2] p-2 rounded-xl border border-[#8B5E3C]/10">
              <Sword className="w-4 h-4 text-rose-600" />
              <div className="flex flex-col">
                <span className="text-[10px] text-[#8B5E3C]/60">击败敌人</span>
                <span className="font-bold text-[#8B5E3C]">{state.stats.enemiesDefeated} 名</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 bg-[#FFF9F2] p-2 rounded-xl border border-[#8B5E3C]/10">
              <Package className="w-4 h-4 text-sky-600" />
              <div className="flex flex-col">
                <span className="text-[10px] text-[#8B5E3C]/60">收集道具</span>
                <span className="font-bold text-[#8B5E3C]">{state.stats.itemsCollected} 件</span>
              </div>
            </div>
          </div>
        </div>

        {/* Build Evaluation Banner */}
        <div className="bg-[#FFE8D6] p-3 rounded-2xl border border-[#8B5E3C]/20 mb-4">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold text-[#8B5E3C] flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" /> 本局 Build 评价
            </span>
            <span className="text-[10px] font-bold bg-amber-200 text-amber-900 px-2 py-0.5 rounded-full">
              {buildEval.title}
            </span>
          </div>
          <p className="text-xs text-[#5C382A] leading-relaxed">
            {buildEval.description}
          </p>
        </div>

        {/* Prominent Play Again Retry Button */}
        <button
          onClick={onRestart}
          className="w-full py-4 rounded-2xl bg-[#FB923C] text-white hover:bg-orange-500 font-extrabold text-base shadow-button active:shadow-button-active active:translate-y-1 transition-all duration-150 border-2 border-orange-600 flex items-center justify-center gap-2"
        >
          <RefreshCw className="w-5 h-5 animate-spin-slow" />
          再来一次！(重抽天赋与地图)
        </button>
      </div>
    </div>
  );
};
