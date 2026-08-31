import React, { useState } from 'react';
import { Talent } from '../data/types';
import { Sparkles, Dices, Eye, Boxes, Search, ShieldAlert, Footprints, Coffee, Wind, HeartPulse, Shield, Handshake, Coins, Flame, Shirt, HelpCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface TalentSelectScreenProps {
  options: Talent[];
  onSelectTalent: (talent: Talent) => void;
}

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Sparkles, Dices, Eye, Boxes, Search, ShieldAlert, Footprints, Coffee, Wind, HeartPulse, Shield, Handshake, Coins, Flame, Shirt, HelpCircle
};

export const TalentSelectScreen: React.FC<TalentSelectScreenProps> = ({
  options,
  onSelectTalent
}) => {
  const [flippedCards, setFlippedCards] = useState<boolean[]>([false, false, false]);
  const [selectedTalent, setSelectedTalent] = useState<Talent | null>(null);

  const handleFlipCard = (index: number) => {
    if (!flippedCards[index]) {
      const next = [...flippedCards];
      next[index] = true;
      setFlippedCards(next);

      // Trigger light confetti if S or A rank revealed
      const talent = options[index];
      if (talent && (talent.rarity === 'S' || talent.rarity === 'A')) {
        confetti({
          particleCount: 30,
          spread: 60,
          origin: { y: 0.6 }
        });
      }
    } else {
      setSelectedTalent(options[index]);
    }
  };

  const getRarityBadge = (rarity: Talent['rarity']) => {
    switch (rarity) {
      case 'S':
        return 'bg-amber-400 text-amber-950 border-amber-500 shadow-sm font-black';
      case 'A':
        return 'bg-purple-400 text-white border-purple-500 shadow-sm font-bold';
      case 'B':
        return 'bg-sky-400 text-white border-sky-500 shadow-sm font-bold';
      case 'C':
        return 'bg-emerald-400 text-emerald-950 border-emerald-500 shadow-sm font-bold';
      case 'D':
      default:
        return 'bg-stone-300 text-stone-800 border-stone-400 font-medium';
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-between p-4 bg-gradient-to-b from-[#FFF8EE] via-[#FFF3E0] to-[#FFE8D6] overflow-y-auto">
      {/* Header Prompt */}
      <div className="text-center mt-2 mb-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-200/80 text-amber-900 text-xs font-bold border border-amber-300/60 mb-2">
          <Sparkles className="w-3.5 h-3.5 text-amber-600 animate-bounce" />
          本局异象规则感知
        </span>
        <h2 className="text-2xl font-bold text-[#8B5E3C]">抽取初始觉醒天赋</h2>
        <p className="text-xs text-[#8B5E3C]/75 mt-1">
          点击背面卡牌翻开，挑选最契合你本局生存构筑的天赋
        </p>
      </div>

      {/* 3 Flip Cards Container */}
      <div className="w-full flex flex-col gap-4 my-auto max-w-[360px]">
        {options.map((talent, index) => {
          const isFlipped = flippedCards[index];
          const isSelected = selectedTalent?.id === talent.id;
          const IconComp = ICON_MAP[talent.icon] || Sparkles;

          return (
            <div
              key={talent.id}
              onClick={() => handleFlipCard(index)}
              className={`relative w-full cursor-pointer transition-all duration-300 perspective-1000 ${
                isSelected ? 'scale-[1.02] ring-4 ring-amber-500/80 rounded-3xl' : ''
              }`}
            >
              <div
                className={`w-full min-h-[125px] rounded-3xl transition-transform duration-500 transform-style-3d shadow-warm border-2 ${
                  isFlipped ? 'rotate-y-180 bg-[#FFF9F2] border-[#8B5E3C]/30' : 'bg-[#8B5E3C] border-[#6B4226]'
                }`}
              >
                {/* Front Side (Card Back Pattern) */}
                <div
                  className={`absolute inset-0 w-full h-full rounded-3xl p-4 flex flex-col items-center justify-center bg-gradient-to-br from-[#8B5E3C] to-[#5C382A] text-[#FFF3E0] backface-hidden ${
                    isFlipped ? 'hidden' : 'flex'
                  }`}
                >
                  <div className="w-10 h-10 rounded-full border-2 border-[#FDBA74]/40 flex items-center justify-center bg-white/10 mb-1">
                    <Sparkles className="w-5 h-5 text-[#FDBA74] animate-pulse" />
                  </div>
                  <span className="text-sm font-bold tracking-wider text-[#FFE8D6]">点击翻开卡牌 #{index + 1}</span>
                  <span className="text-[10px] text-amber-200/60 mt-0.5">未知的天赋力量</span>
                </div>

                {/* Back Side (Revealed Talent Content) */}
                <div
                  className={`w-full h-full p-3.5 rounded-3xl flex flex-col justify-between rotate-y-180 backface-hidden bg-[#FFF9F2] ${
                    isFlipped ? 'block' : 'hidden'
                  }`}
                >
                  {/* Card Title & Rarity */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-2xl bg-amber-100 text-[#8B5E3C] border border-amber-200 shrink-0">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-[#8B5E3C] text-sm leading-snug">{talent.name}</h3>
                        <span className="text-[10px] font-semibold text-[#8B5E3C]/60">{talent.category} 机制</span>
                      </div>
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs border ${getRarityBadge(talent.rarity)}`}>
                      {talent.rarity} 级
                    </span>
                  </div>

                  {/* Description & Effect Summary */}
                  <div className="my-2 bg-[#FFF3E0]/70 p-2.5 rounded-2xl border border-[#8B5E3C]/10 text-xs text-[#5C382A]">
                    <p className="leading-relaxed">{talent.description}</p>
                    <p className="mt-1 font-bold text-amber-800 text-[11px] flex items-center gap-1">
                      ✨ 核心: {talent.effectSummary}
                    </p>
                  </div>

                  {/* Flavor text */}
                  <p className="text-[10px] italic text-[#8B5E3C]/70 truncate">
                    {talent.flavorText}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Confirm Selection Button */}
      <div className="w-full max-w-[360px] my-2">
        <button
          disabled={!selectedTalent}
          onClick={() => selectedTalent && onSelectTalent(selectedTalent)}
          className={`w-full py-3.5 rounded-2xl font-bold text-base shadow-button transition-all duration-200 active:shadow-button-active active:translate-y-1 ${
            selectedTalent
              ? 'bg-[#FB923C] text-white hover:bg-orange-500 border-2 border-orange-600'
              : 'bg-stone-300 text-stone-500 cursor-not-allowed border-2 border-stone-400'
          }`}
        >
          {selectedTalent ? `带上【${selectedTalent.name}】进入规则都市` : '请翻牌并选择一项天赋'}
        </button>
      </div>
    </div>
  );
};
