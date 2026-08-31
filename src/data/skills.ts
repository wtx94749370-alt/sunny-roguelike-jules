import { Skill } from './types';

export const ALL_SKILLS: Skill[] = [
  // --- GAMBLER BUILD ---
  {
    id: 's_re_roll',
    name: '孤注一掷',
    type: 'ACTIVE',
    apCost: 1,
    buildSynergy: 'GAMBLER',
    description: '在判定事件或战斗中使用：重置本次判定/攻击，并根据当前连败加成提升 50% 暴击效果。',
    flavorText: '“掷出骰子的那一刻，筹码就不再属于你了。”',
    icon: 'Dice5',
    combatEffect: {
      type: 'REROLL_LUCK',
      value: 15,
      cooldownTurns: 2,
    }
  },
  {
    id: 's_crit_overload',
    name: '幸运连击',
    type: 'PASSIVE',
    buildSynergy: 'GAMBLER',
    description: '每次触发成功判定或暴击时，恢复 1 点 AP 或 5 点 HP。',
    flavorText: '“幸运是会传染的，尤其是在连胜的时候。”',
    icon: 'Zap'
  },

  // --- SCAVENGER BUILD ---
  {
    id: 's_scavenge_pulse',
    name: '地毯式搜刮',
    type: 'ACTIVE',
    apCost: 2,
    buildSynergy: 'SCAVENGER',
    description: '立即扫描当前区域，直接找出 1 个隐藏资源或宝箱点，无需消耗额外探索尝试。',
    flavorText: '“地上的每一粒灰尘都在指引物资的方向。”',
    icon: 'Radar'
  },
  {
    id: 's_quick_recycle',
    name: '现场分解',
    type: 'ACTIVE',
    apCost: 1,
    buildSynergy: 'SCAVENGER',
    description: '将背包中 1 个无用物品分解，转化为 10 点 HP 治疗或 1 点行动力。',
    flavorText: '“易拉罐变护甲，塑料袋变绷带，这很合理。”',
    icon: 'Recycle'
  },

  // --- LOW-HP BUILD ---
  {
    id: 's_desperate_strike',
    name: '背水一战',
    type: 'ACTIVE',
    apCost: 1,
    buildSynergy: 'LOW_HP',
    description: '战斗技能：造成造成当前已损失生命值 80% 的额外物理伤害。生命值越低伤害越高！',
    flavorText: '“退无可退的时候，向前刺出那一刀最狠。”',
    icon: 'Crosshair',
    combatEffect: {
      type: 'DAMAGE',
      value: 18,
      cooldownTurns: 2,
    }
  },
  {
    id: 's_adrenaline',
    name: '肾上腺素飙升',
    type: 'PASSIVE',
    buildSynergy: 'LOW_HP',
    description: '生命值低于 30% 时，获得 15 点临时护甲，且逃跑与开锁成功率提高 40%。',
    flavorText: '“血液里的怒火比痛觉神经跑得更快。”',
    icon: 'Activity'
  },

  // --- HOARDER BUILD ---
  {
    id: 's_hoard_fortress',
    name: '破烂壁垒',
    type: 'ACTIVE',
    apCost: 1,
    buildSynergy: 'HOARDER',
    description: '战斗技能：利用背包里的杂物堆砌临时防线，获得等于【背包物品数 x 4】的护甲盾。',
    flavorText: '“虽然只是旧书和废铁，但确实能挡子弹。”',
    icon: 'ShieldCheck',
    combatEffect: {
      type: 'SHIELD',
      value: 12,
      cooldownTurns: 1,
    }
  },
  {
    id: 's_pack_mule',
    name: '超载装卸',
    type: 'PASSIVE',
    buildSynergy: 'HOARDER',
    description: '背包满载时，所有普通攻击附带 4 点额外破甲伤害。',
    flavorText: '“背包太重也有好处，比如砸人特别疼。”',
    icon: 'PackagePlus'
  },

  // --- COMBAT & GENERAL BUILD ---
  {
    id: 's_tactical_prep',
    name: '快速战术部署',
    type: 'ACTIVE',
    apCost: 1,
    buildSynergy: 'COMBAT',
    description: '战斗技能：下一击伤害提升 100%，且本回合受到的伤害降低 50%。',
    flavorText: '“观察，锁定，一击必杀。”',
    icon: 'Target',
    combatEffect: {
      type: 'BUFF_NEXT_ATTACK',
      value: 2,
      cooldownTurns: 2,
    }
  },
  {
    id: 's_field_dressing',
    name: '应急战伤处理',
    type: 'ACTIVE',
    apCost: 1,
    buildSynergy: 'GENERAL',
    description: '立即消耗 1 点 AP，包扎伤口恢复 18 点生命值。',
    flavorText: '“绑紧，扯断，继续前进。”',
    icon: 'Bandage',
    combatEffect: {
      type: 'HEAL',
      value: 18,
      cooldownTurns: 3,
    }
  },
  {
    id: 's_lockpick_master',
    name: '巧手无声',
    type: 'PASSIVE',
    buildSynergy: 'GENERAL',
    description: '遇到所有上锁门窗或保险箱事件时，解锁概率增加 35%，且失败不触发陷阱。',
    flavorText: '“只要结构是机械的，就没有打不开的道理。”',
    icon: 'KeyRound'
  },
  {
    id: 's_shadow_flee',
    name: '紧急金蝉脱壳',
    type: 'ACTIVE',
    apCost: 1,
    buildSynergy: 'GENERAL',
    description: '战斗技能：无视敌方控制直接脱离战斗，并对敌方造成 5 点致盲烟雾伤害。',
    flavorText: '“打不过就溜，这不叫逃跑，这叫战略转移。”',
    icon: 'DoorOpen',
    combatEffect: {
      type: 'FLEE',
      value: 5,
      cooldownTurns: 0,
    }
  }
];
