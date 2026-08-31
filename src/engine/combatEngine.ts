import { GameState, getPlayerEffectiveStats, addLog, handlePlayerDeath } from './gameEngine';
import { Skill, Item } from '../data/types';
import { ALL_ITEMS } from '../data/items';

export interface CombatActionResult {
  nextState: GameState;
  combatMessage: string;
}

// Basic Player Attack
export function executePlayerAttack(state: GameState): GameState {
  if (!state.currentEnemy) return state;

  const { atk, def: _playerDef } = getPlayerEffectiveStats(state);
  const enemy = state.currentEnemy;

  // Damage calculation
  let baseDamage = Math.max(1, atk - enemy.def);

  // Critical hit check
  let isCrit = false;
  let critChance = 0.10 + (state.talent?.modifiers.criticalRateBonus || 0);
  if (Math.random() < critChance) {
    isCrit = true;
    baseDamage = Math.round(baseDamage * 1.5);
  }

  const newEnemyHp = Math.max(0, enemy.currentHp - baseDamage);
  const updatedEnemy = { ...enemy, currentHp: newEnemyHp };

  let combatLogMsg = `你发起攻击，对【${enemy.name}】造成了 ${baseDamage} 点${isCrit ? '暴击' : ''}伤害！`;

  let nextState: GameState = {
    ...state,
    currentEnemy: updatedEnemy,
    combatLog: [combatLogMsg, ...state.combatLog]
  };

  // Check Enemy Defeat
  if (newEnemyHp <= 0) {
    return resolveCombatVictory(nextState);
  }

  // Enemy Turn
  return executeEnemyTurn(nextState);
}

// Player Skill Use in Combat
export function executePlayerSkill(state: GameState, skill: Skill): GameState {
  if (!state.currentEnemy) return state;

  const enemy = state.currentEnemy;
  let combatLogMsg = '';
  let nextState = { ...state };

  if (skill.combatEffect) {
    switch (skill.combatEffect.type) {
      case 'DAMAGE': {
        // Desperate strike scaling
        let lostHp = state.maxHp - state.hp;
        let extraDmg = Math.round(lostHp * 0.8);
        let totalDmg = Math.max(5, skill.combatEffect.value + extraDmg);

        const newEnemyHp = Math.max(0, enemy.currentHp - totalDmg);
        combatLogMsg = `施展技能【${skill.name}】，造成 ${totalDmg} 点破防伤害！`;
        nextState.currentEnemy = { ...enemy, currentHp: newEnemyHp };

        if (newEnemyHp <= 0) {
          nextState.combatLog = [combatLogMsg, ...nextState.combatLog];
          return resolveCombatVictory(nextState);
        }
        break;
      }
      case 'HEAL': {
        const heal = Math.min(state.maxHp - state.hp, skill.combatEffect.value);
        nextState.hp = state.hp + heal;
        combatLogMsg = `施展技能【${skill.name}】，恢复了 ${heal} 点生命值！`;
        break;
      }
      case 'SHIELD': {
        // Hoard fortress scaling
        const shieldVal = Math.max(10, state.inventory.length * 4);
        combatLogMsg = `施展技能【${skill.name}】，搭建临时防线，获得了 ${shieldVal} 点护盾缓冲！`;
        nextState.hp = Math.min(state.maxHp, state.hp + Math.round(shieldVal * 0.5)); // half as direct hp boost
        break;
      }
      case 'FLEE': {
        combatLogMsg = `施展技能【${skill.name}】，丢出致盲烟雾对敌造成 ${skill.combatEffect.value} 伤害并成功逃跑！`;
        nextState = addLog(nextState, combatLogMsg, 'info');
        nextState.phase = 'MAP';
        nextState.currentEnemy = null;
        return nextState;
      }
      case 'BUFF_NEXT_ATTACK': {
        const bonusDmg = 12;
        const newEnemyHp = Math.max(0, enemy.currentHp - bonusDmg);
        combatLogMsg = `施展技能【${skill.name}】，强力一击造成 ${bonusDmg} 伤害并降低对方攻击！`;
        nextState.currentEnemy = { ...enemy, currentHp: newEnemyHp };
        if (newEnemyHp <= 0) {
          nextState.combatLog = [combatLogMsg, ...nextState.combatLog];
          return resolveCombatVictory(nextState);
        }
        break;
      }
    }
  }

  nextState.combatLog = [combatLogMsg, ...nextState.combatLog];
  return executeEnemyTurn(nextState);
}

// Player Item Use in Combat
export function executePlayerItemCombat(state: GameState, itemIndex: number): GameState {
  if (!state.currentEnemy) return state;

  const item = state.inventory[itemIndex];
  if (!item) return state;

  let newInventory = state.inventory.filter((_, idx) => idx !== itemIndex);
  let combatLogMsg = '';
  let nextState: GameState = {
    ...state,
    inventory: newInventory
  };

  if (item.type === 'COMBAT_BOMB' && item.combatDamage) {
    const enemy = state.currentEnemy;
    const newEnemyHp = Math.max(0, enemy.currentHp - item.combatDamage);
    combatLogMsg = `使用了【${item.name}】，引发剧烈爆炸造成 ${item.combatDamage} 点属性伤害！`;
    nextState.currentEnemy = { ...enemy, currentHp: newEnemyHp };

    if (item.id === 'i_smoke_can') {
      combatLogMsg += ' 在烟雾掩护下你成功脱离战斗！';
      nextState = addLog(nextState, combatLogMsg, 'info');
      nextState.phase = 'MAP';
      nextState.currentEnemy = null;
      return nextState;
    }

    if (newEnemyHp <= 0) {
      nextState.combatLog = [combatLogMsg, ...nextState.combatLog];
      return resolveCombatVictory(nextState);
    }
  } else if (item.hpRestore) {
    let heal = item.hpRestore;
    if (state.talent?.id === 't_first_aid_sense') heal = Math.round(heal * 1.5);
    nextState.hp = Math.min(state.maxHp, state.hp + heal);
    combatLogMsg = `使用了【${item.name}】，恢复了 ${heal} 点生命值！`;
  }

  nextState.combatLog = [combatLogMsg, ...nextState.combatLog];
  return executeEnemyTurn(nextState);
}

// Flee Combat
export function executeFleeCombat(state: GameState): GameState {
  if (!state.currentEnemy) return state;

  let fleeChance = 0.50 + (state.talent?.modifiers.fleeBonusChance || 0);
  if (Math.random() < fleeChance) {
    let nextState = addLog(state, `成功从【${state.currentEnemy.name}】面前逃跑！`, 'info');
    if (state.talent?.id === 't_smoke_bomb') {
      nextState.ap = Math.min(nextState.maxAp, nextState.ap + 1);
    }
    nextState.phase = 'MAP';
    nextState.currentEnemy = null;
    return nextState;
  }

  let combatLogMsg = `逃跑失败！【${state.currentEnemy.name}】拦截了你的去路！`;
  let nextState: GameState = {
    ...state,
    combatLog: [combatLogMsg, ...state.combatLog]
  };

  return executeEnemyTurn(nextState);
}

// Enemy Turn Resolution
export function executeEnemyTurn(state: GameState): GameState {
  if (!state.currentEnemy) return state;

  const enemy = state.currentEnemy;
  const { def: playerDef } = getPlayerEffectiveStats(state);

  // Thick skin talent reduces incoming damage by 2
  let thickSkin = state.talent?.id === 't_thick_skin' ? 2 : 0;

  let rawDamage = Math.max(1, enemy.atk - playerDef - thickSkin);
  let nextHp = Math.max(0, state.hp - rawDamage);

  let combatLogMsg = `【${enemy.name}】发动攻击，对你造成了 ${rawDamage} 点伤害！`;

  let nextState: GameState = {
    ...state,
    hp: nextHp,
    combatTurn: state.combatTurn + 1,
    combatLog: [combatLogMsg, ...state.combatLog]
  };

  if (nextHp <= 0) {
    return handlePlayerDeath(nextState, `在战斗中被【${enemy.name}】击败`);
  }

  return nextState;
}

// Combat Victory Resolution
export function resolveCombatVictory(state: GameState): GameState {
  if (!state.currentEnemy) return state;

  const enemy = state.currentEnemy;
  let newInventory = [...state.inventory];
  let itemsCollected = state.stats.itemsCollected;
  let dropMsg = '';

  if (enemy.dropItemId) {
    const dropItem = ALL_ITEMS.find(i => i.id === enemy.dropItemId);
    if (dropItem && newInventory.length < state.maxInventorySize) {
      newInventory.push(dropItem);
      itemsCollected++;
      dropMsg = ` 并获得了战利品【${dropItem.name}】！`;
    }
  }

  const isBossDefeated = enemy.isBoss || enemy.id === 'e_boss_sun_goose';

  let nextState: GameState = {
    ...state,
    inventory: newInventory,
    phase: isBossDefeated ? 'SETTLEMENT' : 'MAP',
    currentEnemy: null,
    stats: {
      ...state.stats,
      enemiesDefeated: state.stats.enemiesDefeated + 1,
      itemsCollected,
      isVictory: isBossDefeated
    }
  };

  const victoryText = `击败了【${enemy.name}】！${dropMsg}`;
  nextState = addLog(nextState, victoryText, 'loot');

  if (isBossDefeated) {
    nextState = addLog(nextState, '恭喜你！击败了规则都市的主宰【落日霸王大鹅】，顺利破解了第一阶段异象！', 'heal');
  }

  return nextState;
}
