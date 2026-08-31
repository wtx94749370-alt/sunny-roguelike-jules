import React, { useState } from 'react';
import { GameState } from '../engine/gameEngine';
import { Skill, Item } from '../data/types';
import { Sword, BookOpen, ShoppingBag, Footprints, ShieldAlert, Crown, Dog, Box, Clock, Package, Bird } from 'lucide-react';

interface CombatScreenProps {
  state: GameState;
  onAttack: () => void;
  onUseSkill: (skill: Skill) => void;
  onUseItem: (itemIndex: number) => void;
  onFlee: () => void;
}

const ENEMY_ICONS: Record<string, React.FC<{ className?: string }>> = {
  Dog, Box, Clock, Package, Bird, Crown
};

export const CombatScreen: React.FC<CombatScreenProps> = ({
  state,
  onAttack,
  onUseSkill,
  onUseItem,
  onFlee
}) => {
  const [activeMenu, setActiveMenu] = useState<'NONE' | 'SKILLS' | 'ITEMS'>('NONE');

  const enemy = state.currentEnemy;
  if (!enemy) return null;

  const enemyHpPercent = Math.max(0, Math.min(100, Math.round((enemy.currentHp / enemy.maxHp) * 100)));
  const IconComp = ENEMY_ICONS[enemy.icon] || ShieldAlert;

  const activeSkills = state.skills.filter(s => s.type === 'ACTIVE');
  const combatItems = state.inventory
    .map((item, idx) => ({ item, idx }))
    .filter(({ item }) => item.usableInCombat || item.type === 'CONSUMABLE_HP' || item.type === 'COMBAT_BOMB');

  return (
    <div className="flex-1 flex flex-col p-3 bg-gradient-to-b from-[#FFF8EE] via-[#FFF3E0] to-[#FFE8D6] overflow-y-auto">
      {/* Enemy Card */}
      <div className={`p-4 rounded-3xl border-4 shadow-warm mb-3 transition-all duration-300 ${
        enemy.isBoss
          ? 'bg-gradient-to-br from-rose-100 via-amber-100 to-orange-100 border-rose-400'
          : 'bg-[#FFF9F2] border-[#8B5E3C]/30'
      }`}>
        <div className="flex items-center gap-3 mb-2">
          <div className={`p-3 rounded-2xl border-2 shadow-sm ${
            enemy.isBoss ? 'bg-rose-500 text-white border-rose-600 animate-bounce' : 'bg-amber-100 text-[#8B5E3C] border-amber-300'
          }`}>
            <IconComp className="w-8 h-8" />
          </div>

          <div className="flex-1">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-base text-[#8B5E3C] flex items-center gap-1">
                {enemy.name}
              </h3>
              {enemy.isBoss && (
                <span className="text-[10px] font-black bg-rose-500 text-white px-2 py-0.5 rounded-full shadow-sm">
                  ★ Mini-Boss
                </span>
              )}
            </div>

            {/* Health Bar */}
            <div className="mt-1.5">
              <div className="flex justify-between text-[11px] font-bold text-[#8B5E3C] mb-0.5">
                <span>敌方生命</span>
                <span>{enemy.currentHp} / {enemy.maxHp}</span>
              </div>
              <div className="w-full h-3 bg-[#E8D5C4] rounded-full overflow-hidden p-0.5 border border-[#8B5E3C]/20">
                <div
                  className="h-full bg-gradient-to-r from-red-500 to-rose-600 rounded-full transition-all duration-300"
                  style={{ width: `${enemyHpPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <p className="text-xs text-[#5C382A] bg-white/60 p-2.5 rounded-xl border border-[#8B5E3C]/10 leading-relaxed">
          {enemy.description}
        </p>

        {enemy.specialAbility && (
          <span className="inline-block mt-2 text-[10px] font-bold text-rose-800 bg-rose-100 px-2.5 py-1 rounded-lg border border-rose-200">
            ⚠️ 技能: {enemy.specialAbility}
          </span>
        )}
      </div>

      {/* Combat Log Box */}
      <div className="flex-1 bg-[#FFF9F2] p-3 rounded-2xl border-2 border-[#8B5E3C]/20 shadow-inner mb-3 overflow-y-auto max-h-[160px] flex flex-col gap-1.5 text-xs text-[#5C382A]">
        <span className="text-[10px] font-bold text-[#8B5E3C]/60 border-b border-[#8B5E3C]/10 pb-1 mb-0.5">
          ⚔️ 战况记录 (回合 #{state.combatTurn})
        </span>
        {state.combatLog.map((log, idx) => (
          <p key={idx} className={`leading-snug ${idx === 0 ? 'font-bold text-amber-900 bg-amber-100/60 p-1.5 rounded-lg' : 'opacity-80'}`}>
            {log}
          </p>
        ))}
      </div>

      {/* Submenus for Skills / Items */}
      {activeMenu === 'SKILLS' && (
        <div className="bg-[#FFF3E0] p-3 rounded-2xl border-2 border-amber-400 mb-2 shadow-md animate-in slide-in-from-bottom duration-150">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#8B5E3C]">选择主动技能释放：</span>
            <button onClick={() => setActiveMenu('NONE')} className="text-xs font-bold text-[#8B5E3C]/60">取消</button>
          </div>
          <div className="flex flex-col gap-1.5 max-h-[120px] overflow-y-auto">
            {activeSkills.map((skill) => (
              <button
                key={skill.id}
                onClick={() => {
                  onUseSkill(skill);
                  setActiveMenu('NONE');
                }}
                className="w-full p-2 rounded-xl bg-[#FFF9F2] hover:bg-amber-100 border border-[#8B5E3C]/20 text-left text-xs font-bold text-[#8B5E3C] flex items-center justify-between"
              >
                <span>{skill.name}</span>
                <span className="text-[10px] bg-amber-200 text-amber-900 px-1.5 py-0.5 rounded">
                  {skill.apCost || 1} AP
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {activeMenu === 'ITEMS' && (
        <div className="bg-[#FFF3E0] p-3 rounded-2xl border-2 border-amber-400 mb-2 shadow-md animate-in slide-in-from-bottom duration-150">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#8B5E3C]">选择战斗可用道具：</span>
            <button onClick={() => setActiveMenu('NONE')} className="text-xs font-bold text-[#8B5E3C]/60">取消</button>
          </div>
          {combatItems.length > 0 ? (
            <div className="flex flex-col gap-1.5 max-h-[120px] overflow-y-auto">
              {combatItems.map(({ item, idx }) => (
                <button
                  key={idx}
                  onClick={() => {
                    onUseItem(idx);
                    setActiveMenu('NONE');
                  }}
                  className="w-full p-2 rounded-xl bg-[#FFF9F2] hover:bg-amber-100 border border-[#8B5E3C]/20 text-left text-xs font-bold text-[#8B5E3C] flex items-center justify-between"
                >
                  <span>{item.name}</span>
                  <span className="text-[10px] text-emerald-800 bg-emerald-100 px-1.5 py-0.5 rounded">
                    {item.effectText}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[#8B5E3C]/60 p-2 text-center">背包中无战斗可用道具！</p>
          )}
        </div>
      )}

      {/* Combat Action Buttons */}
      <div className="grid grid-cols-2 gap-2 mt-auto">
        <button
          onClick={onAttack}
          className="py-3 rounded-2xl bg-gradient-to-r from-rose-500 to-rose-600 text-white font-extrabold text-sm shadow-button active:shadow-button-active active:translate-y-1 flex items-center justify-center gap-1.5 border border-rose-700"
        >
          <Sword className="w-4 h-4" /> 基础攻击
        </button>

        <button
          onClick={() => setActiveMenu(activeMenu === 'SKILLS' ? 'NONE' : 'SKILLS')}
          className="py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 text-white font-extrabold text-sm shadow-button active:shadow-button-active active:translate-y-1 flex items-center justify-center gap-1.5 border border-amber-700"
        >
          <BookOpen className="w-4 h-4" /> 释放技能
        </button>

        <button
          onClick={() => setActiveMenu(activeMenu === 'ITEMS' ? 'NONE' : 'ITEMS')}
          className="py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-extrabold text-sm shadow-button active:shadow-button-active active:translate-y-1 flex items-center justify-center gap-1.5 border border-emerald-700"
        >
          <ShoppingBag className="w-4 h-4" /> 使用道具
        </button>

        <button
          onClick={onFlee}
          className="py-3 rounded-2xl bg-stone-200 text-stone-800 font-extrabold text-sm border-2 border-stone-400 shadow-sm hover:bg-stone-300 flex items-center justify-center gap-1.5"
        >
          <Footprints className="w-4 h-4" /> 逃跑脱离
        </button>
      </div>
    </div>
  );
};
