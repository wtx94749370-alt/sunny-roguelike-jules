import React from 'react';
import { GameState } from '../engine/gameEngine';
import { evaluatePlayerBuild } from '../engine/statsEngine';
import { Sparkles, BookOpen, Layers, Dice5, Zap, Radar, Recycle, Crosshair, Activity, ShieldCheck, PackagePlus, Target, Bandage, KeyRound, DoorOpen } from 'lucide-react';

interface SkillsAndTalentPanelProps {
  state: GameState;
  activeView: 'SKILLS' | 'TALENT';
}

const SKILL_ICONS: Record<string, React.FC<{ className?: string }>> = {
  Dice5, Zap, Radar, Recycle, Crosshair, Activity, ShieldCheck, PackagePlus, Target, Bandage, KeyRound, DoorOpen
};

export const SkillsAndTalentPanel: React.FC<SkillsAndTalentPanelProps> = ({
  state,
  activeView
}) => {
  const buildEval = evaluatePlayerBuild(state);

  return (
    <div className="flex-1 flex flex-col p-3 bg-gradient-to-b from-[#FFF8EE] to-[#FFF3E0] overflow-y-auto">
      {/* Current Active Synergy Evaluation Banner */}
      <div className="bg-[#FFE8D6] p-3 rounded-2xl border-2 border-[#8B5E3C]/20 shadow-sm mb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-amber-600" />
            <h3 className="text-xs font-bold text-[#8B5E3C]">本局构筑流派派系</h3>
          </div>
          <span className="text-[10px] font-bold bg-amber-200 text-amber-900 px-2 py-0.5 rounded-full border border-amber-300">
            契合度 {buildEval.synergyScore}%
          </span>
        </div>

        <div className="mt-1.5">
          <h4 className="font-extrabold text-sm text-[#8B5E3C]">{buildEval.title}</h4>
          <p className="text-xs text-[#5C382A] mt-0.5 leading-relaxed">{buildEval.description}</p>
        </div>

        <div className="flex flex-wrap gap-1 mt-2">
          {buildEval.tags.map((tag, idx) => (
            <span key={idx} className="text-[10px] font-bold bg-[#FFF9F2] text-[#8B5E3C] px-2 py-0.5 rounded-md border border-[#8B5E3C]/15">
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* VIEW 1: TALENT VIEW */}
      {activeView === 'TALENT' && (
        <div className="flex flex-col gap-2.5">
          <h3 className="text-xs font-bold text-[#8B5E3C] flex items-center gap-1 px-1">
            <Sparkles className="w-4 h-4 text-amber-500" /> 本局觉醒核心天赋
          </h3>

          {state.talent ? (
            <div className="bg-[#FFF9F2] p-3.5 rounded-2xl border-2 border-[#8B5E3C]/25 shadow-warm-sm">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-amber-100 text-[#8B5E3C] border border-amber-200">
                    <Sparkles className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#8B5E3C]">{state.talent.name}</h4>
                    <span className="text-[10px] font-semibold text-[#8B5E3C]/60">{state.talent.category} 机制</span>
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-300 text-amber-950 border border-amber-400">
                  {state.talent.rarity} 级
                </span>
              </div>

              <p className="text-xs text-[#5C382A] bg-[#FFF3E0] p-2.5 rounded-xl border border-[#8B5E3C]/10 mb-2 leading-relaxed">
                {state.talent.description}
              </p>

              <p className="text-[10px] italic text-[#8B5E3C]/70">
                {state.talent.flavorText}
              </p>
            </div>
          ) : (
            <div className="bg-amber-100/50 p-4 rounded-2xl text-center text-xs text-[#8B5E3C]/60">
              尚未觉醒天赋。
            </div>
          )}
        </div>
      )}

      {/* VIEW 2: SKILLS VIEW */}
      {activeView === 'SKILLS' && (
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-xs font-bold text-[#8B5E3C] flex items-center gap-1">
              <BookOpen className="w-4 h-4 text-amber-600" /> 拥有技能魔导书 ({state.skills.length})
            </h3>
            <span className="text-[10px] text-[#8B5E3C]/60">可在战斗或探查中释放</span>
          </div>

          <div className="flex flex-col gap-2">
            {state.skills.map((skill) => {
              const IconComp = SKILL_ICONS[skill.icon] || BookOpen;

              return (
                <div
                  key={skill.id}
                  className="bg-[#FFF9F2] p-3 rounded-2xl border-2 border-[#8B5E3C]/20 shadow-sm flex flex-col gap-1.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-xl bg-amber-100 text-[#8B5E3C] border border-amber-200">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <h4 className="font-bold text-xs text-[#8B5E3C]">{skill.name}</h4>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-200">
                        {skill.buildSynergy}
                      </span>
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-sky-100 text-sky-900 border border-sky-200">
                        {skill.type === 'ACTIVE' ? `主动 (${skill.apCost || 1} AP)` : '被动'}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-[#5C382A] leading-relaxed">
                    {skill.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
