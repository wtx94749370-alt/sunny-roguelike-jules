import React, { useState } from 'react';
import { Item } from '../data/types';
import { GameState } from '../engine/gameEngine';
import { Apple, Zap, Milk, BriefcaseMedical, Bandage, Key, Wrench, CreditCard, Flashlight, Coins, Bomb, Wind, Sword, Hammer, Shirt, Shield, Smile, BookOpen, PackageX, CheckCircle, Trash2 } from 'lucide-react';

interface InventoryPanelProps {
  state: GameState;
  onUseItem: (index: number) => void;
  onEquipItem: (index: number) => void;
  onDiscardItem: (index: number) => void;
}

const ITEM_ICONS: Record<string, React.FC<{ className?: string }>> = {
  Apple, Zap, Milk, BriefcaseMedical, Bandage, Key, Wrench, CreditCard, Flashlight, Coins, Bomb, Wind, Sword, Hammer, Shirt, Shield, Smile, BookOpen
};

export const InventoryPanel: React.FC<InventoryPanelProps> = ({
  state,
  onUseItem,
  onEquipItem,
  onDiscardItem
}) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedItem = selectedIndex !== null ? state.inventory[selectedIndex] : null;

  const getItemQualityStyle = (quality: Item['quality']) => {
    switch (quality) {
      case 'RARE':
        return 'bg-purple-100 text-purple-900 border-purple-300';
      case 'UNCOMMON':
        return 'bg-sky-100 text-sky-900 border-sky-300';
      case 'COMMON':
      default:
        return 'bg-amber-100 text-amber-900 border-amber-300';
    }
  };

  return (
    <div className="flex-1 flex flex-col p-3 bg-gradient-to-b from-[#FFF8EE] to-[#FFF3E0] overflow-y-auto">
      {/* Equipped Loadout Section */}
      <div className="bg-[#FFE8D6] p-3 rounded-2xl border border-[#8B5E3C]/20 shadow-sm mb-3">
        <h3 className="text-xs font-bold text-[#8B5E3C] mb-2 flex items-center justify-between">
          <span>🛡️ 当前全套装备栏</span>
          <span className="text-[10px] text-[#8B5E3C]/70">自动计算面板加成</span>
        </h3>

        <div className="grid grid-cols-2 gap-2">
          {/* Weapon Slot */}
          <div className="bg-[#FFF9F2] p-2 rounded-xl border border-[#8B5E3C]/20 flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-rose-100 text-rose-700">
              <Sword className="w-4 h-4" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[10px] text-[#8B5E3C]/60 font-semibold">武器</span>
              <span className="text-xs font-bold text-[#8B5E3C] truncate">
                {state.equippedWeapon ? state.equippedWeapon.name : '空手 (无武器)'}
              </span>
            </div>
          </div>

          {/* Armor Slot */}
          <div className="bg-[#FFF9F2] p-2 rounded-xl border border-[#8B5E3C]/20 flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-amber-100 text-amber-800">
              <Shield className="w-4 h-4" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[10px] text-[#8B5E3C]/60 font-semibold">防具</span>
              <span className="text-xs font-bold text-[#8B5E3C] truncate">
                {state.equippedArmor ? state.equippedArmor.name : '布衣 (无防具)'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Inventory Grid Header */}
      <div className="flex items-center justify-between mb-2 px-1">
        <span className="text-xs font-bold text-[#8B5E3C]">
          🎒 随身背包 ({state.inventory.length} / {state.maxInventorySize})
        </span>
        <span className="text-[10px] text-[#8B5E3C]/60">点击物品可查看或使用</span>
      </div>

      {/* Inventory Grid Slots */}
      <div className="grid grid-cols-4 gap-2 mb-3">
        {Array.from({ length: state.maxInventorySize }).map((_, index) => {
          const item = state.inventory[index];
          const isSelected = selectedIndex === index;
          const IconComp = item ? (ITEM_ICONS[item.icon] || PackageX) : PackageX;

          return (
            <button
              key={index}
              onClick={() => item && setSelectedIndex(index)}
              className={`aspect-square rounded-2xl border-2 p-2 flex flex-col items-center justify-center transition-all duration-200 relative ${
                item
                  ? isSelected
                    ? 'bg-amber-200 border-amber-500 shadow-md scale-[1.03]'
                    : 'bg-[#FFF9F2] border-[#8B5E3C]/25 hover:border-amber-400'
                  : 'bg-amber-100/30 border-dashed border-[#8B5E3C]/15 cursor-default'
              }`}
            >
              {item ? (
                <>
                  <IconComp className="w-6 h-6 text-[#8B5E3C]" />
                  <span className="text-[10px] font-bold text-[#8B5E3C] truncate w-full text-center mt-1">
                    {item.name}
                  </span>
                </>
              ) : (
                <span className="text-[10px] text-[#8B5E3C]/30 font-bold">空</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Selected Item Detail Panel */}
      {selectedItem !== null && selectedIndex !== null ? (
        <div className="bg-[#FFF3E0] p-3.5 rounded-2xl border-2 border-[#8B5E3C]/30 shadow-md mt-auto animate-in slide-in-from-bottom duration-200">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div>
              <h4 className="font-bold text-sm text-[#8B5E3C]">{selectedItem.name}</h4>
              <span className={`inline-block text-[10px] px-2 py-0.5 rounded-full border mt-0.5 ${getItemQualityStyle(selectedItem.quality)}`}>
                {selectedItem.quality === 'RARE' ? '稀有' : selectedItem.quality === 'UNCOMMON' ? '精良' : '普通'} 道具
              </span>
            </div>

            <button
              onClick={() => setSelectedIndex(null)}
              className="text-xs text-[#8B5E3C]/60 hover:text-[#8B5E3C] font-bold"
            >
              关闭
            </button>
          </div>

          <p className="text-xs text-[#5C382A] bg-[#FFF9F2] p-2.5 rounded-xl border border-[#8B5E3C]/15 mb-2">
            {selectedItem.description}
          </p>

          <p className="text-xs font-bold text-amber-900 bg-amber-100 p-2 rounded-xl border border-amber-200 mb-3">
            ✨ 效果: {selectedItem.effectText}
          </p>

          {/* Action Buttons */}
          <div className="flex gap-2">
            {(selectedItem.type === 'CONSUMABLE_HP' || selectedItem.type === 'CONSUMABLE_AP') && (
              <button
                onClick={() => {
                  onUseItem(selectedIndex);
                  setSelectedIndex(null);
                }}
                className="flex-1 py-2 rounded-xl bg-emerald-500 text-white font-bold text-xs shadow-sm hover:bg-emerald-600 flex items-center justify-center gap-1"
              >
                <CheckCircle className="w-3.5 h-3.5" /> 使用道具
              </button>
            )}

            {(selectedItem.type === 'EQUIP_WEAPON' || selectedItem.type === 'EQUIP_ARMOR') && (
              <button
                onClick={() => {
                  onEquipItem(selectedIndex);
                  setSelectedIndex(null);
                }}
                className="flex-1 py-2 rounded-xl bg-amber-500 text-white font-bold text-xs shadow-sm hover:bg-amber-600 flex items-center justify-center gap-1"
              >
                <Sword className="w-3.5 h-3.5" /> 穿戴装备
              </button>
            )}

            <button
              onClick={() => {
                onDiscardItem(selectedIndex);
                setSelectedIndex(null);
              }}
              className="py-2 px-3 rounded-xl bg-rose-100 text-rose-700 font-bold text-xs border border-rose-200 hover:bg-rose-200 flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" /> 丢弃
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-[#FFE8D6]/60 p-3 rounded-2xl border border-dashed border-[#8B5E3C]/20 text-center text-xs text-[#8B5E3C]/60 mt-auto">
          选中格子中的物品，可在这里查看故事效果与操作。
        </div>
      )}
    </div>
  );
};
