export type Rarity = 'S' | 'A' | 'B' | 'C' | 'D';

export type TalentCategory = 'EXPLORE' | 'COMBAT' | 'RESOURCE' | 'LUCK' | 'SURVIVAL' | 'SPECIAL';

export interface Talent {
  id: string;
  name: string;
  rarity: Rarity;
  category: TalentCategory;
  description: string;
  flavorText: string;
  icon: string;
  effectSummary: string;
  modifiers: {
    containerExtraLootChance?: number; // e.g., 0.45
    reviveOnceHpPercent?: number; // e.g., 0.25 (revive with 25% HP)
    failStackBonus?: number; // e.g., 0.15 luck gain on failure
    lowHpHiddenOptionChance?: number; // e.g., 0.35 when HP < 35%
    apCostReduction?: number; // reduced AP on deep searches
    hoardDefPerItem?: number; // +1 defense per inventory item
    lowTierGearBonus?: { minCount: number; bonusAtk: number; bonusDef: number };
    maxHpModifier?: number;
    dailyBonusAp?: number;
    fleeBonusChance?: number;
    criticalRateBonus?: number;
  };
}

export type SkillType = 'ACTIVE' | 'PASSIVE';

export interface Skill {
  id: string;
  name: string;
  type: SkillType;
  apCost?: number;
  description: string;
  flavorText: string;
  icon: string;
  buildSynergy: 'GAMBLER' | 'SCAVENGER' | 'LOW_HP' | 'HOARDER' | 'COMBAT' | 'GENERAL';
  combatEffect?: {
    type: 'DAMAGE' | 'HEAL' | 'SHIELD' | 'REROLL_LUCK' | 'FLEE' | 'BUFF_NEXT_ATTACK';
    value: number;
    cooldownTurns?: number;
  };
}

export type ItemType = 'CONSUMABLE_HP' | 'CONSUMABLE_AP' | 'TOOL_KEY' | 'COMBAT_BOMB' | 'EQUIP_WEAPON' | 'EQUIP_ARMOR' | 'SPECIAL';

export interface Item {
  id: string;
  name: string;
  type: ItemType;
  quality: 'COMMON' | 'UNCOMMON' | 'RARE';
  description: string;
  effectText: string;
  icon: string;
  hpRestore?: number;
  apRestore?: number;
  atkBonus?: number;
  defBonus?: number;
  combatDamage?: number;
  keyType?: string; // e.g., 'BRASS_KEY', 'CROWBAR', 'CLINIC_CARD'
  usableInCombat?: boolean;
  usableInMap?: boolean;
}

export interface LocationNode {
  id: string;
  name: string;
  description: string;
  icon: string;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'DANGER';
  apCost: number;
  tags: string[];
  lootFocus: string;
  bgGradient: string;
}

export interface Enemy {
  id: string;
  name: string;
  maxHp: number;
  currentHp: number;
  atk: number;
  def: number;
  description: string;
  icon: string;
  specialAbility?: string;
  isBoss?: boolean;
  dropItemId?: string;
}

export interface EventOption {
  id: string;
  text: string;
  apCost?: number;
  reqItem?: string; // item id or keyType
  reqSkill?: string; // skill id
  reqTalentCategory?: TalentCategory;
  reqTalentId?: string;
  reqMinHpRatio?: number; // e.g. 0.3 (HP <= 30%)
  outcome: {
    logText: string;
    hpChange?: number;
    apChange?: number;
    getItemIds?: string[];
    getSkillId?: string;
    triggerCombatEnemyId?: string;
    statLuckIncrease?: number;
  };
}

export interface GameEvent {
  id: string;
  title: string;
  locationId?: string; // null for general events
  description: string;
  imageHint?: string;
  options: EventOption[];
}
