import { Talent, Skill, Item, LocationNode, Enemy, GameEvent, EventOption } from '../data/types';
import { ALL_TALENTS } from '../data/talents';
import { ALL_SKILLS } from '../data/skills';
import { ALL_ITEMS } from '../data/items';
import { ALL_LOCATIONS } from '../data/locations';
import { ALL_EVENTS } from '../data/events';
import { ALL_ENEMIES } from '../data/enemies';

export type GamePhase = 'TALENT_SELECT' | 'MAP' | 'EVENT' | 'COMBAT' | 'SETTLEMENT';

export interface ActionLog {
  id: string;
  timestamp: string;
  text: string;
  type: 'info' | 'combat' | 'loot' | 'danger' | 'heal';
}

export interface RunStats {
  daysSurvived: number;
  locationsVisited: number;
  enemiesDefeated: number;
  itemsCollected: number;
  skillsAcquired: number;
  causeOfDeath: string;
  isVictory: boolean;
}

export interface GameState {
  phase: GamePhase;
  day: number;
  ap: number;
  maxAp: number;
  hp: number;
  maxHp: number;
  baseAtk: number;
  baseDef: number;
  luckStack: number;
  reviveUsed: boolean;

  // Player loadout
  talent: Talent | null;
  talentOptions: Talent[];
  skills: Skill[];
  inventory: Item[];
  maxInventorySize: number;
  equippedWeapon: Item | null;
  equippedArmor: Item | null;

  // Active Exploration / Encounter
  currentLocationId: string | null;
  currentEvent: GameEvent | null;
  currentEnemy: Enemy | null;
  combatTurn: number;
  combatLog: string[];

  // History & Stats
  logs: ActionLog[];
  stats: RunStats;
}

export function createInitialState(): GameState {
  // Randomly pick 3 distinct talents for card draw
  const shuffledTalents = [...ALL_TALENTS].sort(() => 0.5 - Math.random());
  const talentOptions = shuffledTalents.slice(0, 3);

  return {
    phase: 'TALENT_SELECT',
    day: 1,
    ap: 8,
    maxAp: 8,
    hp: 60,
    maxHp: 60,
    baseAtk: 8,
    baseDef: 2,
    luckStack: 0,
    reviveUsed: false,

    talent: null,
    talentOptions,
    skills: [ALL_SKILLS.find(s => s.id === 's_field_dressing')!], // Default starter skill
    inventory: [ALL_ITEMS.find(i => i.id === 'i_canned_peach')!], // Default starter food
    maxInventorySize: 8,
    equippedWeapon: null,
    equippedArmor: null,

    currentLocationId: null,
    currentEvent: null,
    currentEnemy: null,
    combatTurn: 1,
    combatLog: [],

    logs: [
      {
        id: 'init_1',
        timestamp: '第 1 天 08:00',
        text: '在这个暖黄色的落日都市里，你醒来了。现实规则似乎发生了一丝偏差...',
        type: 'info'
      }
    ],
    stats: {
      daysSurvived: 1,
      locationsVisited: 0,
      enemiesDefeated: 0,
      itemsCollected: 1,
      skillsAcquired: 1,
      causeOfDeath: '未知的规则异变',
      isVictory: false,
    }
  };
}

// Calculate effective stats (base + equipment + talent modifiers)
export function getPlayerEffectiveStats(state: GameState) {
  let atk = state.baseAtk;
  let def = state.baseDef;

  // Equipment
  if (state.equippedWeapon?.atkBonus) atk += state.equippedWeapon.atkBonus;
  if (state.equippedArmor?.defBonus) def += state.equippedArmor.defBonus;

  // Hoarder talent: +1 defense per inventory item
  if (state.talent?.id === 't_hoarder_master') {
    def += state.inventory.length;
  }

  // Low tier gear talent
  if (state.talent?.id === 't_low_tier_hero') {
    const commonCount = state.inventory.filter(i => i.quality === 'COMMON').length +
      (state.equippedWeapon?.quality === 'COMMON' ? 1 : 0) +
      (state.equippedArmor?.quality === 'COMMON' ? 1 : 0);
    if (commonCount >= 3) {
      atk += 6;
      def += 2;
    }
  }

  // Low HP talent attack bonus
  if (state.talent?.id === 't_stubborn_walk' && (state.hp / state.maxHp) <= 0.20) {
    atk += 4;
  }

  return { atk, def };
}

// Check requirement for event option
export function checkOptionAvailability(
  option: EventOption,
  state: GameState
): { available: boolean; reason?: string } {
  if (option.reqItem) {
    const hasItem = state.inventory.some(
      i => i.id === option.reqItem || i.keyType === option.reqItem
    );
    if (!hasItem) {
      const itemDef = ALL_ITEMS.find(i => i.id === option.reqItem || i.keyType === option.reqItem);
      return { available: false, reason: `缺少道具: ${itemDef ? itemDef.name : option.reqItem}` };
    }
  }

  if (option.reqSkill) {
    const hasSkill = state.skills.some(s => s.id === option.reqSkill);
    if (!hasSkill) {
      const skillDef = ALL_SKILLS.find(s => s.id === option.reqSkill);
      return { available: false, reason: `需要技能: ${skillDef ? skillDef.name : option.reqSkill}` };
    }
  }

  if (option.reqTalentCategory) {
    if (state.talent?.category !== option.reqTalentCategory) {
      return { available: false, reason: `需要【${option.reqTalentCategory}】类开局天赋` };
    }
  }

  if (option.reqTalentId) {
    if (state.talent?.id !== option.reqTalentId) {
      return { available: false, reason: '缺少特定开局天赋' };
    }
  }

  if (option.reqMinHpRatio !== undefined) {
    if ((state.hp / state.maxHp) > option.reqMinHpRatio) {
      return { available: false, reason: `需要生命值低于 ${Math.round(option.reqMinHpRatio * 100)}%` };
    }
  }

  if (option.apCost && state.ap < option.apCost) {
    return { available: false, reason: `行动力不足 (${state.ap}/${option.apCost})` };
  }

  return { available: true };
}

// Add log entry
export function addLog(state: GameState, text: string, type: ActionLog['type']): GameState {
  const newLog: ActionLog = {
    id: `log_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
    timestamp: `第 ${state.day} 天`,
    text,
    type
  };
  return {
    ...state,
    logs: [newLog, ...state.logs]
  };
}

// Select Talent and transition to MAP phase
export function selectTalent(state: GameState, talent: Talent): GameState {
  let maxHp = state.maxHp;
  let ap = state.ap;
  let maxAp = state.maxAp;
  const newInventory = [...state.inventory];

  if (talent.modifiers.maxHpModifier) {
    maxHp = Math.max(20, maxHp + talent.modifiers.maxHpModifier);
  }
  if (talent.modifiers.dailyBonusAp) {
    maxAp += talent.modifiers.dailyBonusAp;
    ap += talent.modifiers.dailyBonusAp;
  }

  // Pocket Plus talent bonus
  if (talent.id === 't_pockets_plus') {
    const flashlight = ALL_ITEMS.find(i => i.id === 'i_flashlight');
    const crowbar = ALL_ITEMS.find(i => i.id === 'i_crowbar');
    if (flashlight) newInventory.push(flashlight);
    if (crowbar) newInventory.push(crowbar);
  }

  // Lucky coin talent bonus
  if (talent.id === 't_lucky_coin') {
    const coin = ALL_ITEMS.find(i => i.id === 'i_lucky_coin');
    if (coin && !newInventory.some(i => i.id === coin.id)) {
      newInventory.push(coin);
    }
  }

  let nextState: GameState = {
    ...state,
    phase: 'MAP',
    talent,
    maxHp,
    hp: Math.min(state.hp, maxHp),
    ap,
    maxAp,
    inventory: newInventory,
  };

  nextState = addLog(
    nextState,
    `觉醒天赋【${talent.name}】(${talent.rarity}级): ${talent.description}`,
    'info'
  );

  return nextState;
}

// Visit Location Node
export function visitLocation(state: GameState, locationId: string): GameState {
  const location = ALL_LOCATIONS.find(l => l.id === locationId);
  if (!location) return state;

  let apCost = location.apCost;
  if (state.talent?.modifiers.apCostReduction && (location.riskLevel === 'HIGH' || location.riskLevel === 'DANGER')) {
    apCost = Math.max(1, apCost - state.talent.modifiers.apCostReduction);
  }

  if (state.ap < apCost) {
    return addLog(state, `行动力不足，无法前往【${location.name}】！`, 'danger');
  }

  const remainingAp = state.ap - apCost;

  // Find a matching event for this location or pick random general event
  const locationEvents = ALL_EVENTS.filter(e => e.locationId === locationId || !e.locationId);
  const pickedEvent = locationEvents[Math.floor(Math.random() * locationEvents.length)];

  let nextState: GameState = {
    ...state,
    ap: remainingAp,
    currentLocationId: locationId,
    currentEvent: pickedEvent,
    phase: 'EVENT',
    stats: {
      ...state.stats,
      locationsVisited: state.stats.locationsVisited + 1
    }
  };

  nextState = addLog(nextState, `到达【${location.name}】，消耗 ${apCost} 点行动力。`, 'info');
  return nextState;
}

// Choose Option in Event Dialog
export function resolveEventOption(state: GameState, option: EventOption): GameState {
  const check = checkOptionAvailability(option, state);
  if (!check.available) {
    return addLog(state, `无法选择该选项: ${check.reason}`, 'danger');
  }

  let nextHp = state.hp;
  let nextAp = state.ap;
  let newInventory = [...state.inventory];
  let newSkills = [...state.skills];
  let luckStack = state.luckStack;
  let itemsCollected = state.stats.itemsCollected;
  let skillsAcquired = state.stats.skillsAcquired;

  if (option.apCost) nextAp = Math.max(0, nextAp - option.apCost);
  if (option.outcome.hpChange) nextHp = Math.min(state.maxHp, nextHp + option.outcome.hpChange);
  if (option.outcome.apChange) nextAp = Math.min(state.maxAp, nextAp + option.outcome.apChange);

  // Scavenger extra loot chance
  if (option.outcome.getItemIds) {
    for (const itemId of option.outcome.getItemIds) {
      const itemDef = ALL_ITEMS.find(i => i.id === itemId);
      if (itemDef && newInventory.length < state.maxInventorySize) {
        newInventory.push(itemDef);
        itemsCollected++;
      }
    }
    // Talent scavenger king extra item
    if (state.talent?.id === 't_scavenger_king' && Math.random() < 0.5) {
      const extraItem = ALL_ITEMS[Math.floor(Math.random() * ALL_ITEMS.length)];
      if (newInventory.length < state.maxInventorySize) {
        newInventory.push(extraItem);
        itemsCollected++;
      }
    }
  }

  if (option.outcome.getSkillId) {
    const skillDef = ALL_SKILLS.find(s => s.id === option.outcome.getSkillId);
    if (skillDef && !newSkills.some(s => s.id === skillDef.id)) {
      newSkills.push(skillDef);
      skillsAcquired++;
    }
  }

  if (option.outcome.statLuckIncrease) {
    luckStack += option.outcome.statLuckIncrease;
  }

  let nextState: GameState = {
    ...state,
    hp: nextHp,
    ap: nextAp,
    inventory: newInventory,
    skills: newSkills,
    luckStack,
    stats: {
      ...state.stats,
      itemsCollected,
      skillsAcquired
    }
  };

  nextState = addLog(nextState, option.outcome.logText, option.outcome.hpChange && option.outcome.hpChange < 0 ? 'danger' : 'loot');

  // Trigger Combat if enemy specified
  if (option.outcome.triggerCombatEnemyId) {
    const enemyDef = ALL_ENEMIES.find(e => e.id === option.outcome.triggerCombatEnemyId);
    if (enemyDef) {
      nextState.phase = 'COMBAT';
      nextState.currentEnemy = { ...enemyDef, currentHp: enemyDef.maxHp };
      nextState.combatTurn = 1;
      nextState.combatLog = [`遭遇了敌人【${enemyDef.name}】！准备战斗！`];
      return nextState;
    }
  }

  // Check if player died from event hp loss
  if (nextHp <= 0) {
    return handlePlayerDeath(nextState, '在搜刮过程中触发事故致死');
  }

  // Return to MAP phase
  nextState.phase = 'MAP';
  nextState.currentEvent = null;

  // Check end of day if AP is 0
  if (nextState.ap <= 0) {
    return nextDay(nextState);
  }

  return nextState;
}

// Next Day progression when AP exhausted
export function nextDay(state: GameState): GameState {
  const nextDayNum = state.day + 1;
  let newAp = state.maxAp;

  let nextState: GameState = {
    ...state,
    day: nextDayNum,
    ap: newAp,
    phase: 'MAP',
    currentEvent: null,
    stats: {
      ...state.stats,
      daysSurvived: nextDayNum
    }
  };

  nextState = addLog(
    nextState,
    `夜幕降临又退去。第 ${nextDayNum} 天到来！你的行动力完全恢复 (${newAp}/${newAp})。`,
    'info'
  );

  return nextState;
}

// Item actions: Use, Equip, Discard
export function useItem(state: GameState, itemIndex: number): GameState {
  const item = state.inventory[itemIndex];
  if (!item) return state;

  let hp = state.hp;
  let ap = state.ap;
  let newInventory = state.inventory.filter((_, idx) => idx !== itemIndex);

  // Heal modifier check
  let healAmount = item.hpRestore || 0;
  if (state.talent?.id === 't_first_aid_sense' && healAmount > 0) {
    healAmount = Math.round(healAmount * 1.5);
  }

  hp = Math.min(state.maxHp, hp + healAmount);
  if (item.apRestore) ap = Math.min(state.maxAp, ap + item.apRestore);

  let nextState: GameState = {
    ...state,
    hp,
    ap,
    inventory: newInventory
  };

  nextState = addLog(
    nextState,
    `使用了道具【${item.name}】: ${item.effectText}`,
    'heal'
  );

  return nextState;
}

export function equipItem(state: GameState, itemIndex: number): GameState {
  const item = state.inventory[itemIndex];
  if (!item) return state;

  let newInventory = state.inventory.filter((_, idx) => idx !== itemIndex);
  let weapon = state.equippedWeapon;
  let armor = state.equippedArmor;

  if (item.type === 'EQUIP_WEAPON') {
    if (weapon) newInventory.push(weapon);
    weapon = item;
  } else if (item.type === 'EQUIP_ARMOR') {
    if (armor) newInventory.push(armor);
    armor = item;
  }

  let nextState: GameState = {
    ...state,
    inventory: newInventory,
    equippedWeapon: weapon,
    equippedArmor: armor
  };

  nextState = addLog(nextState, `装备了【${item.name}】！`, 'info');
  return nextState;
}

export function discardItem(state: GameState, itemIndex: number): GameState {
  const item = state.inventory[itemIndex];
  if (!item) return state;

  const newInventory = state.inventory.filter((_, idx) => idx !== itemIndex);
  let nextState: GameState = {
    ...state,
    inventory: newInventory
  };

  nextState = addLog(nextState, `丢弃了道具【${item.name}】。`, 'info');
  return nextState;
}

// Handle player death or revive
export function handlePlayerDeath(state: GameState, cause: string): GameState {
  // Phoenix rebirth talent
  if (state.talent?.id === 't_phoenix_rebirth' && !state.reviveUsed) {
    const reviveHp = Math.round(state.maxHp * 0.35);
    let nextState: GameState = {
      ...state,
      hp: reviveHp,
      ap: state.ap + 2,
      reviveUsed: true,
      phase: state.phase === 'COMBAT' ? 'COMBAT' : 'MAP',
    };
    nextState = addLog(
      nextState,
      `【规则庇护·九命】生效！免除死亡并以 ${reviveHp} 点 HP 和 2 AP 复活！`,
      'heal'
    );
    return nextState;
  }

  let finalStats: RunStats = {
    ...state.stats,
    causeOfDeath: cause,
    isVictory: false
  };

  let nextState: GameState = {
    ...state,
    hp: 0,
    phase: 'SETTLEMENT',
    stats: finalStats
  };

  nextState = addLog(nextState, `不幸身亡！死因：${cause}`, 'danger');
  return nextState;
}
