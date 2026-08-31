import { useState } from 'react';
import {
  GameState,
  createInitialState,
  selectTalent,
  visitLocation,
  resolveEventOption,
  useItem,
  equipItem,
  discardItem
} from './engine/gameEngine';
import {
  executePlayerAttack,
  executePlayerSkill,
  executePlayerItemCombat,
  executeFleeCombat
} from './engine/combatEngine';
import { HeaderBar } from './components/HeaderBar';
import { BottomNav, NavTab } from './components/BottomNav';
import { TalentSelectScreen } from './components/TalentSelectScreen';
import { MapView } from './components/MapView';
import { EventDialogModal } from './components/EventDialogModal';
import { InventoryPanel } from './components/InventoryPanel';
import { SkillsAndTalentPanel } from './components/SkillsAndTalentPanel';
import { CombatScreen } from './components/CombatScreen';
import { SettlementModal } from './components/SettlementModal';
import { Talent, Skill, EventOption } from './data/types';

export default function App() {
  const [state, setState] = useState<GameState>(createInitialState());
  const [activeTab, setActiveTab] = useState<NavTab>('MAP');

  // --- HANDLERS ---
  const handleSelectTalent = (talent: Talent) => {
    setState(prev => selectTalent(prev, talent));
    setActiveTab('MAP');
  };

  const handleSelectLocation = (locationId: string) => {
    setState(prev => visitLocation(prev, locationId));
  };

  const handleSelectEventOption = (option: EventOption) => {
    setState(prev => resolveEventOption(prev, option));
  };

  // Combat handlers
  const handleCombatAttack = () => {
    setState(prev => executePlayerAttack(prev));
  };

  const handleCombatSkill = (skill: Skill) => {
    setState(prev => executePlayerSkill(prev, skill));
  };

  const handleCombatItem = (itemIndex: number) => {
    setState(prev => executePlayerItemCombat(prev, itemIndex));
  };

  const handleCombatFlee = () => {
    setState(prev => executeFleeCombat(prev));
  };

  // Inventory handlers
  const handleUseItem = (index: number) => {
    setState(prev => useItem(prev, index));
  };

  const handleEquipItem = (index: number) => {
    setState(prev => equipItem(prev, index));
  };

  const handleDiscardItem = (index: number) => {
    setState(prev => discardItem(prev, index));
  };

  // Restart Handler
  const handleRestart = () => {
    setState(createInitialState());
    setActiveTab('MAP');
  };

  return (
    <div className="w-full h-full flex flex-col justify-between bg-[#FFF9F2] overflow-hidden relative select-none font-sans">
      {/* 1. Header Bar (shown if talent picked & not in settlement/talent select) */}
      {state.phase !== 'TALENT_SELECT' && (
        <HeaderBar state={state} />
      )}

      {/* 2. Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {state.phase === 'TALENT_SELECT' && (
          <TalentSelectScreen
            options={state.talentOptions}
            onSelectTalent={handleSelectTalent}
          />
        )}

        {state.phase === 'COMBAT' && (
          <CombatScreen
            state={state}
            onAttack={handleCombatAttack}
            onUseSkill={handleCombatSkill}
            onUseItem={handleCombatItem}
            onFlee={handleCombatFlee}
          />
        )}

        {state.phase === 'EVENT' && state.currentEvent && (
          <>
            <MapView
              currentAp={state.ap}
              onSelectLocation={handleSelectLocation}
            />
            <EventDialogModal
              event={state.currentEvent}
              state={state}
              onSelectOption={handleSelectEventOption}
            />
          </>
        )}

        {state.phase === 'MAP' && (
          <>
            {activeTab === 'MAP' && (
              <MapView
                currentAp={state.ap}
                onSelectLocation={handleSelectLocation}
              />
            )}

            {activeTab === 'BAG' && (
              <InventoryPanel
                state={state}
                onUseItem={handleUseItem}
                onEquipItem={handleEquipItem}
                onDiscardItem={handleDiscardItem}
              />
            )}

            {(activeTab === 'SKILLS' || activeTab === 'TALENT') && (
              <SkillsAndTalentPanel
                state={state}
                activeView={activeTab}
              />
            )}

            {activeTab === 'LOG' && (
              <div className="flex-1 flex flex-col p-3 bg-gradient-to-b from-[#FFF8EE] to-[#FFF3E0] overflow-y-auto">
                <h3 className="text-xs font-bold text-[#8B5E3C] mb-2 px-1">📜 都市探查历史日志</h3>
                <div className="flex flex-col gap-2">
                  {state.logs.map((log) => (
                    <div
                      key={log.id}
                      className="bg-[#FFF9F2] p-2.5 rounded-2xl border border-[#8B5E3C]/15 text-xs text-[#5C382A] flex flex-col gap-0.5"
                    >
                      <span className="text-[10px] font-semibold text-[#8B5E3C]/60">{log.timestamp}</span>
                      <p className="leading-snug">{log.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* 3. Bottom Navigation (shown in MAP/EVENT phase) */}
      {state.phase !== 'TALENT_SELECT' && state.phase !== 'SETTLEMENT' && (
        <BottomNav
          activeTab={activeTab}
          onTabChange={setActiveTab}
          inventoryCount={state.inventory.length}
          skillsCount={state.skills.length}
        />
      )}

      {/* 4. Death / Victory Settlement Overlay */}
      {state.phase === 'SETTLEMENT' && (
        <SettlementModal
          state={state}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}
