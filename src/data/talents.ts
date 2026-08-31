import { Talent } from './types';

export const ALL_TALENTS: Talent[] = [
  // --- S RARITY ---
  {
    id: 't_phoenix_rebirth',
    name: '规则庇护·九命',
    rarity: 'S',
    category: 'SURVIVAL',
    description: '遭遇致命伤害时不会死亡，立刻以 35% 最大生命值复活，并获得 2 点行动力。（每局限 1 次）',
    flavorText: '“系统提示：检测到违反规则的死亡，已自动驳回。”',
    icon: 'Sparkles',
    effectSummary: '死亡复活 35% HP + 2 AP',
    modifiers: {
      reviveOnceHpPercent: 0.35,
    }
  },
  {
    id: 't_gambler_fate',
    name: '赌徒的幸运轮盘',
    rarity: 'S',
    category: 'LUCK',
    description: '所有概率判定（开锁/避险/搜刮）失败时，累计 20% 幸运值加成到下一次判定。判定成功后清空。',
    flavorText: '“运气只是尚未到账的连败补偿。”',
    icon: 'Dices',
    effectSummary: '失败时下一次成功率 +20% 叠加',
    modifiers: {
      failStackBonus: 0.20,
    }
  },

  // --- A RARITY ---
  {
    id: 't_low_hp_shadow',
    name: '濒死直觉',
    rarity: 'A',
    category: 'SPECIAL',
    description: '当当前生命值低于 35% 时，探索地图必定触发“隐秘安全通道”或“隐藏宝箱”事件。',
    flavorText: '“只有走在悬崖边的人，才能看见岩壁上的暗号。”',
    icon: 'Eye',
    effectSummary: '低血量(<=35%)解锁暗道与隐藏宝箱',
    modifiers: {
      lowHpHiddenOptionChance: 0.80,
    }
  },
  {
    id: 't_hoarder_master',
    name: '垃圾山守护者',
    rarity: 'A',
    category: 'RESOURCE',
    description: '背包中每持有 1 件道具，防御力 +1；低品质（普通）道具达到 5 件以上时，搜索时不消耗行动力。',
    flavorText: '“在末日里，任何破烂都可能是拯救生命的钥匙。”',
    icon: 'Boxes',
    effectSummary: '每件道具 +1 护甲，破烂达 5 件免搜索 AP',
    modifiers: {
      hoardDefPerItem: 1,
    }
  },
  {
    id: 't_scavenger_king',
    name: '双重搜刮者',
    rarity: 'A',
    category: 'EXPLORE',
    description: '打开任何箱子、柜子或垃圾堆时，有 50% 概率额外获得一件随机实用道具。',
    flavorText: '“夹层里总会留着上一任主人遗漏的惊喜。”',
    icon: 'Search',
    effectSummary: '容器搜刮 50% 额外获得道具',
    modifiers: {
      containerExtraLootChance: 0.50,
    }
  },

  // --- B RARITY ---
  {
    id: 't_low_tier_hero',
    name: '破铜烂铁流派',
    rarity: 'B',
    category: 'SPECIAL',
    description: '当你身上装备或持有 3 件以上普通(Common)品质物品时，攻击力 +6，暴击率 +20%。',
    flavorText: '“拿着平底锅和塑料棒的疯子，往往比正规武装更危险。”',
    icon: 'ShieldAlert',
    effectSummary: '3+ 普通物品获得 +6 攻击 & +20% 暴击',
    modifiers: {
      lowTierGearBonus: { minCount: 3, bonusAtk: 6, bonusDef: 2 },
      criticalRateBonus: 0.20,
    }
  },
  {
    id: 't_night_walker',
    name: '夜行省力术',
    rarity: 'B',
    category: 'EXPLORE',
    description: '“深入探索”与“进入高危区域”的行动力消耗降低 1 点（最低降至 1 点）。',
    flavorText: '“熟悉地形后，连巷口的积水都能踩出捷径。”',
    icon: 'Footprints',
    effectSummary: '高危/深入探索 AP 消耗 -1',
    modifiers: {
      apCostReduction: 1,
    }
  },
  {
    id: 't_coffee_addict',
    name: '高能咖啡因',
    rarity: 'B',
    category: 'RESOURCE',
    description: '每日起始额外获得 2 点行动力，但最大生命值上限减少 10 点。',
    flavorText: '“只要心脏还在跳动，我就还能再搜一个街区！”',
    icon: 'Coffee',
    effectSummary: '每日 AP +2，最大 HP -10',
    modifiers: {
      dailyBonusAp: 2,
      maxHpModifier: -10,
    }
  },

  // --- C RARITY ---
  {
    id: 't_smoke_bomb',
    name: '烟雾溜号法',
    rarity: 'C',
    category: 'COMBAT',
    description: '战斗中“逃跑”成功率提升至 90%，且逃跑成功后回复 1 点行动力。',
    flavorText: '“留得青山在，不怕没废品捡。”',
    icon: 'Wind',
    effectSummary: '战斗逃跑成功率 90% 且返还 1 AP',
    modifiers: {
      fleeBonusChance: 0.40,
    }
  },
  {
    id: 't_first_aid_sense',
    name: '包扎达人',
    rarity: 'C',
    category: 'SURVIVAL',
    description: '使用任何恢复类药品（绷带、理疗包、过期牛奶）时，恢复效果提高 50%。',
    flavorText: '“再过期的酒精，也是对付伤口的好东西。”',
    icon: 'HeartPulse',
    effectSummary: '所有药品恢复效果 +50%',
    modifiers: {}
  },
  {
    id: 't_thick_skin',
    name: '钝感力',
    rarity: 'C',
    category: 'SURVIVAL',
    description: '受到的所有伤害固定减少 2 点（最小受击伤害为 1）。最大生命值 +15。',
    flavorText: '“神经粗大有时并不是坏事。”',
    icon: 'Shield',
    effectSummary: '固定减伤 2，最大生命 +15',
    modifiers: {
      maxHpModifier: 15,
    }
  },
  {
    id: 't_street_bargain',
    name: '规则漏洞·交易',
    rarity: 'C',
    category: 'RESOURCE',
    description: '遇到 NPC 交易或特殊事件时，可用 1 件任意普通物品兑换稀有道具。',
    flavorText: '“用半瓶矿泉水换一把手枪？在异象里这叫市场规律。”',
    icon: 'Handshake',
    effectSummary: 'NPC 交易事件获得隐藏兑换选项',
    modifiers: {}
  },

  // --- D RARITY ---
  {
    id: 't_lucky_coin',
    name: '口袋硬币',
    rarity: 'D',
    category: 'LUCK',
    description: '开局自带一枚【神秘纪念币】。虽然看上去没用，但在关键时刻可能派上用场。',
    flavorText: '“抛起它，让上帝决定你今天吃罐头还是吃苦头。”',
    icon: 'Coins',
    effectSummary: '开局自带神秘硬币道具',
    modifiers: {}
  },
  {
    id: 't_stubborn_walk',
    name: '硬骨头',
    rarity: 'D',
    category: 'COMBAT',
    description: '生命值低于 20% 时，基础攻击力 +4。',
    flavorText: '“困兽犹斗，何况是想活下去的人类。”',
    icon: 'Flame',
    effectSummary: '残血(<=20%)时攻击力 +4',
    modifiers: {}
  },
  {
    id: 't_pockets_plus',
    name: '多口袋大衣',
    rarity: 'D',
    category: 'RESOURCE',
    description: '初始背包容量无损，开局随机获得 2 个工具类物品（如铁丝、手电筒）。',
    flavorText: '“你永远不知道我这个口袋里装了什么。”',
    icon: 'Shirt',
    effectSummary: '开局随机获得 2 个基础工具',
    modifiers: {}
  },
  {
    id: 't_curious_cat',
    name: '好奇猫心',
    rarity: 'D',
    category: 'EXPLORE',
    description: '探索新地点时 30% 概率不消耗行动力，但受到的异象精神伤害 +2。',
    flavorText: '“猫有九条命，我只有一条，但这不妨碍我去看看。”',
    icon: 'HelpCircle',
    effectSummary: '探索 30% 概率免 AP，陷阱伤害 +2',
    modifiers: {}
  }
];
